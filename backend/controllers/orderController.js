import { supabaseServiceRole } from '../services/supabaseService.js';

async function calculateCartTotal(cartId) {
  const { data: cartItems, error: cartItemsError } = await supabaseServiceRole
    .from('cart_items')
    .select(`
      product_id,
      quantity,
      products (
        price,
        stock,
        name
      )
    `)
    .eq('cart_id', cartId);

  if (cartItemsError) {
    console.error('Error fetching cart items:', cartItemsError);
    throw new Error('Failed to fetch cart items.');
  }
  if (!cartItems || cartItems.length === 0) {
    throw new Error('Cart is empty.');
  }

  let totalAmount = 0;
  for (const item of cartItems) {
    const product = item.products;
    if (!product || item.quantity > product.stock) {
      throw new Error(`Product ${product?.name || item.product_id} is out of stock or requested quantity exceeds available stock.`);
    }
    totalAmount += product.price * item.quantity;
  }
  return { totalAmount, cartItems };
}

const processCheckout = async (req, res) => {
  const { cartId } = req.body;

  if (!cartId) {
    return res.status(400).json({ message: 'Cart ID is required.' });
  }

  try {
    const { totalAmount, cartItems } = await calculateCartTotal(cartId);

    res.status(200).json({
      message: 'Checkout validation successful',
      totalAmount: totalAmount.toFixed(2),
      cartItemsDetails: cartItems.map((item) => ({
        productId: item.product_id,
        quantity: item.quantity,
        price: item.products.price,
        name: item.products.name,
        stock: item.products.stock
      }))
    });
  } catch (error) {
    console.error('Checkout validation error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

const mockPaymentConfirmation = async (req, res) => {
  const { orderId, amount } = req.body;
  const userId = req.user.id;

  if (!orderId || !amount) {
    return res.status(400).json({ message: 'Order ID and amount are required for payment.' });
  }

  try {
    const isPaymentSuccessful = Math.random() > 0.1;

    if (!isPaymentSuccessful) {
      await supabaseServiceRole.from('transactions').insert({
        order_id: orderId,
        user_id: userId,
        amount: parseFloat(amount),
        status: 'failed',
        payment_method: 'mock_card',
        transaction_ref: `mock_fail_${Date.now()}`
      });
      return res.status(400).json({ message: 'Mock payment failed. Please try again.' });
    }

    await supabaseServiceRole
      .from('orders')
      .update({ status: 'processing', updated_at: new Date().toISOString() })
      .eq('id', orderId);

    const { data: transaction, error: transactionError } = await supabaseServiceRole
      .from('transactions')
      .insert({
        order_id: orderId,
        user_id: userId,
        amount: parseFloat(amount),
        status: 'succeeded',
        payment_method: 'mock_card',
        transaction_ref: `mock_success_${Date.now()}`
      })
      .select();

    if (transactionError) throw transactionError;

    res.status(200).json({
      message: 'Mock payment successful!',
      transactionId: transaction[0].id,
      orderId: orderId,
      status: 'succeeded'
    });
  } catch (error) {
    console.error('Mock payment error:', error.message);
    res.status(500).json({ message: 'Payment processing error.' });
  }
};

const createOrder = async (req, res) => {
  const { cartId, shippingAddress } = req.body;
  const userId = req.user.id;

  if (!cartId || !shippingAddress) {
    return res.status(400).json({ message: 'Cart ID and shipping address are required.' });
  }

  const { street, city, state, zip, country } = shippingAddress;
  if (!street || !city || !state || !zip || !country) {
    return res.status(400).json({ message: 'Full shipping address is required.' });
  }

  try {
    const { totalAmount, cartItems } = await calculateCartTotal(cartId);

    const { data: newOrder, error: orderError } = await supabaseServiceRole
      .from('orders')
      .insert({
        user_id: userId,
        total_amount: totalAmount,
        status: 'pending',
        shipping_address: shippingAddress,
        created_at: new Date().toISOString()
      })
      .select();

    if (orderError) throw orderError;
    const orderId = newOrder[0].id;

    const orderItemsToInsert = [];
    const stockUpdatePromises = [];

    for (const item of cartItems) {
      const product = item.products;
      orderItemsToInsert.push({
        order_id: orderId,
        product_id: item.product_id,
        product_name: product.name,
        product_price: product.price,
        quantity: item.quantity,
        created_at: new Date().toISOString()
      });

      stockUpdatePromises.push(
        supabaseServiceRole
          .from('products')
          .update({ stock: product.stock - item.quantity, updated_at: new Date().toISOString() })
          .eq('id', item.product_id)
      );
    }

    const { error: orderItemsError } = await supabaseServiceRole
      .from('order_items')
      .insert(orderItemsToInsert);

    if (orderItemsError) throw orderItemsError;

    await Promise.all(stockUpdatePromises);

    const { error: clearCartError } = await supabaseServiceRole
      .from('cart_items')
      .delete()
      .eq('cart_id', cartId);

    if (clearCartError) console.error('Error clearing cart items:', clearCartError);

    res.status(201).json({
      message: 'Order created successfully. Proceed to payment.',
      orderId: orderId,
      totalAmount: totalAmount.toFixed(2)
    });
  } catch (error) {
    console.error('Order creation error:', error.message);
    res.status(500).json({ message: 'Failed to create order: ' + error.message });
  }
};

export {
  processCheckout,
  createOrder,
  mockPaymentConfirmation
};

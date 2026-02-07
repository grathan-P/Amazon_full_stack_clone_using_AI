import express from 'express';
import {
  processCheckout,
  createOrder,
  mockPaymentConfirmation
} from '../controllers/orderController.js';

const router = express.Router();

router.post('/checkout-validation', processCheckout);
router.post('/create-order', createOrder);
router.post('/mock-payment', mockPaymentConfirmation);

export default router;

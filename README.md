# Amazon Full Stack Clone

A full-stack e-commerce application built to replicate core Amazon features including product browsing, shopping cart, checkout, and order management.

## Project Overview

This project is a complete e-commerce platform with:
- **Frontend**: React-based user interface with Vite, Tailwind CSS, and Redux state management
- **Backend**: Node.js/Express API with Supabase database integration
- **Features**: Product catalog, shopping cart, user authentication, checkout, order tracking, and admin product uploads

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Redux** - State management
- **Supabase Client** - Database connection
- **i18n** - Multi-language support

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Supabase** - Backend-as-a-Service database
- **JSON** (db.json) - Local data storage

## Project Structure

```
amazon full stack clone/
├── frontend/
│   ├── public/              # Static assets
│   │   └── images/          # Public images (box categories)
│   ├── images/              # Product images (organized by categories)
│   │   ├── box2.jpg
│   │   ├── box3/            # Category 3 images (box3_1.jpg - box3_4.jpg)
│   │   ├── box4/            # Category 4 images (box4_1.jpg - box4_4.jpg)
│   │   ├── box5/            # Category 5 images (box5_1.jpg - box5_4.jpg)
│   │   ├── box6/            # Category 6 images (b61.jpg - b64.jpg)
│   │   ├── box7/            # Category 7 images (b71.jpg - b74.jpg)
│   │   ├── box8/            # Category 8 images (b81.jpg - b84.jpg)
│   │   ├── box9/            # Category 9 images (b91.jpg - b94.jpg)
│   │   └── hero/            # Hero slider images
│   ├── produtsimages/       # High-quality product images (85+ images)
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── HeroSlider.jsx
│   │   │   ├── CategoryGrid.jsx
│   │   │   ├── CategoryBox.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── FeaturedDeals.jsx
│   │   │   ├── PromoBanner.jsx
│   │   │   ├── PromotionalBanner.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrdersPage.jsx
│   │   │   ├── OrderSuccessPage.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── SearchPage.jsx
│   │   │   └── AdminProductUploadPage.jsx
│   │   ├── redux/           # Redux store and slices
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── authSlice.js
│   │   │       ├── cartSlice.js
│   │   │       └── productSlice.js
│   │   ├── services/        # API calls
│   │   │   └── api.js
│   │   ├── context/         # React context
│   │   │   └── LanguageContext.jsx
│   │   ├── i18n/            # Internationalization
│   │   │   └── translations.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── supabaseClient.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env (not tracked, includes Supabase keys)
├── backend/
│   ├── controllers/         # Route controllers
│   │   └── orderController.js
│   ├── routes/              # API routes
│   │   └── orderRoutes.js
│   ├── middleware/          # Express middleware
│   │   └── authMiddleware.js
│   ├── services/            # Business logic
│   │   └── supabaseService.js
│   ├── index.js             # Entry point
│   ├── db.json              # Local database (fallback)
│   ├── package.json
│   └── .env (not tracked, includes Supabase and port config)
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
```

### Backend Setup

```bash
cd backend
npm install
```

## Running the Application

### Development Mode

Open two terminals and run:

**Terminal 1 - Backend:**
```bash
npm --prefix backend run dev
```

**Terminal 2 - Frontend:**
```bash
npm --prefix frontend run dev
```

Or use the VS Code tasks:
- Run "backend: dev" task
- Run "frontend: dev" task

The frontend will typically run on `http://localhost:5173`
The backend will typically run on `http://localhost:3000` or configured port

## Key Features

- 🛍️ **Product Browsing** - Browse products with category filters and search functionality
- 🛒 **Shopping Cart** - Add/remove items, manage cart state with Redux
- 🔐 **Authentication** - User login and registration with protected routes
- 💳 **Checkout** - Complete checkout process with order management
- 📦 **Order Tracking** - View order history and status
- 👨‍💼 **Admin Panel** - Upload and manage products
- 🌍 **Multi-language** - Support for multiple languages via i18n
- 🎨 **Responsive Design** - Mobile-friendly UI with Tailwind CSS

## API Endpoints

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create a new order
- `GET /api/orders/:id` - Get specific order

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

## Database

The application uses Supabase for data persistence. Connection is configured in:
- Frontend: `src/supabaseClient.js`
- Backend: `services/supabaseService.js`

Local development also uses `db.json` for fallback data storage.

## Environment Variables

Create `.env` files in both frontend and backend directories with necessary configuration:

**Backend .env:**
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
PORT=3000
```

**Frontend .env:**
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_KEY=your_supabase_key
```

## Project State Management

- **Redux Store**: Manages app state for auth, cart, and products
- **Auth Slice**: User authentication state
- **Cart Slice**: Shopping cart items and totals
- **Product Slice**: Product catalog and filters

## Components Overview

### Navigation & Layout
- **Navbar** - Amazon-style navigation with location selector, search bar, account dropdown, and cart badge
- **Footer** - Footer navigation and links

### Home Page Sections
- **HeroSlider** - 4-slide carousel featuring hero products with auto-rotation and manual navigation
- **CategoryGrid** - 8 featured category boxes displaying products in 2x2 grids:
  1. Get your game on (Gaming)
  2. Shop Fashion for less (Fashion)
  3. New home arrivals under $50 (Home)
  4. Shop for your home essentials (Home/Essentials)
  5. Top categories in Kitchen appliances (Kitchen)
  6. Refresh your space (Home/Decor)
  7. Fashion trends you like (Fashion)
  8. Easy updates for elevated spaces (Home/Decor)
- **CategoryBox** - Individual category component with 4-item grid layout

### Product Display
- **ProductCard** - Individual product card with image, name, price, discount badge
- **FeaturedDeals** - Promotional featured deals section
- **PromoBanner** - Banner advertisements
- **PromotionalBanner** - Additional promotional sections

### Product Carousels (HomePage)
- **Popular Items** - 10 featured products (tech gadgets, home essentials)
- **Best Sellers in Fashion** - 8 fashion and kitchen products
- **Gaming Store** - 8 gaming products and accessories
- **Toys for Little Ones** - 8 toy products and educational items

## Pages

- `HomePage` - Landing page
- `ProductDetailPage` - Product information
- `CartPage` - Shopping cart
- `CheckoutPage` - Checkout process
- `OrdersPage` - Order history
- `OrderSuccessPage` - Order confirmation
- `AuthPage` - Login/Register
- `ProfilePage` - User profile
- `SearchPage` - Product search results
- `AdminProductUploadPage` - Admin product management

## Middleware

- `authMiddleware` - Protects routes requiring authentication

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is provided as-is for educational and development purposes.

## Contact & Support

For issues or questions, please refer to the project documentation or contact the development team.

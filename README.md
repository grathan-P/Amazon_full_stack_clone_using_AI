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
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── redux/           # Redux store and slices
│   │   ├── services/        # API calls
│   │   ├── context/         # React context
│   │   ├── i18n/            # Internationalization
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── controllers/         # Route controllers
│   ├── routes/              # API routes
│   ├── middleware/          # Express middleware
│   ├── services/            # Business logic
│   ├── index.js             # Entry point
│   ├── db.json              # Local database
│   └── package.json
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

- `Navbar` - Navigation header
- `HeroSlider` - Featured product slider
- `CategoryGrid` - Product category display
- `ProductCard` - Individual product card
- `CategoryBox` - Category box component
- `FeaturedDeals` - Promotional deals section
- `PromoBanner` - Banner advertisements
- `Footer` - Footer navigation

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

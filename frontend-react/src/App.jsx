import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import AdminProductManagement from './pages/AdminProductManagement'
import AdminCategoryManagement from './pages/AdminCategoryManagement'
import AdminOrderManagement from './pages/AdminOrderManagement'
import AdminCouponManagement from './pages/AdminCouponManagement'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="w-full bg-background min-h-screen text-text-primary">
        <Navbar />
        <main className="min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<AdminProductManagement />} />
            <Route path="/admin/categories" element={<AdminCategoryManagement />} />
            <Route path="/admin/orders" element={<AdminOrderManagement />} />
            <Route path="/admin/coupons" element={<AdminCouponManagement />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

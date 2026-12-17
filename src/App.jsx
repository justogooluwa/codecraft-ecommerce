import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart";
import Register from "./pages/Register";
import Login from "./pages/Login";
import OrderHistory from "./pages/OrderHistory";
import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerProfile from "./pages/CustomerProfile";
import Checkout from "./pages/CheckOut";
import OrderConfirmation from "./pages/OrderConfirmation";
import OrderTracking from "./pages/OrderTracking";
import AppRoutes from "./routes/AppRoutes";


const Placeholder = ({ title }) => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <h1 className="text-3xl font-bold">{title}</h1>
  </div>
);

function App() {
  return (
    // <BrowserRouter>
     <AuthProvider>
    <CartProvider>
      <Navbar />
         <AppRoutes />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/about" element={<Placeholder title="About CodeCraft" />} />
        <Route path="*" element={<Placeholder title="Page Not Found" />} />
        <Route path="/checkout" element={<Checkout />}/>
        <Route path="/account/orders" element={<OrderHistory />}/>
        <Route path="/account" element={<CustomerDashboard />}/>
        <Route path="/account/profile" element={<CustomerProfile />}/>
        <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmation />}/>
        <Route path="/account/orders/:orderNumber/track" element={<OrderTracking />}/>
      </Routes>
      <Footer />
       </CartProvider>
       </AuthProvider>
    // </BrowserRouter>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";

// import Home from "../pages/Home";
// import Products from "../pages/Products";
// import ProductDetails from "../pages/ProductDetails";
// import Cart from "../pages/Cart";
// import Checkout from "../pages/Checkout";
// import Login from "../pages/Login";
// import Register from "../pages/Register";
// import CustomerDashboard from "../pages/CustomerDashboard";
// import CustomerProfile from "../pages/CustomerProfile";
// import OrderHistory from "../pages/OrderHistory";

import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminOrders from "../pages/admin/AdminOrders";
import AdminCustomers from "../pages/admin/AdminCustomers";
import AdminPayments from "../pages/admin/AdminPayments";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      {/* <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} /> */}

      {/* Protected Routes */}
      {/* <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      /> */}

      {/* <Route
        path="/account"
        element={
          <ProtectedRoute>
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/account/profile"
        element={
            <ProtectedRoute>
            <CustomerProfile />
            </ProtectedRoute>
        }
        />

        <Route
        path="/account/orders"
        element={
            <ProtectedRoute>
            <OrderHistory />
            </ProtectedRoute>
        }
        /> */}

        <Route
        path="/admin"
        element={
          // <ProtectedRoute>
            <AdminLayout />
          // </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="payments" element={<AdminPayments />} />
      </Route>
          </Routes>
  );
};

export default AppRoutes;
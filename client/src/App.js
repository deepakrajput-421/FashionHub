import './App.css';
import {Routes, Route, BrowserRouter, Navigate} from "react-router-dom";
import {Home} from "./component/home.jsx";
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import {lazy, Suspense, useEffect, useState} from 'react';
import Loader from './pages/Loader.jsx';

const Login = lazy(() => import('./pages/login.jsx').then(m => ({default: m.Login})));
const Dashboard = lazy(() => import('./Admin-dashboard/Dashboard').then(m => ({default: m.Dashboard})));
const AddCloth = lazy(() => import('./Admin-dashboard/AddCloth'));
const Manage = lazy(() => import('./Admin-dashboard/Manage.jsx').then(m => ({default: m.Manage})));
const AddCategory = lazy(() => import('./Admin-dashboard/AddCategory.jsx'));
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'));
const CategoryData = lazy(() => import('./pages/CategoryData.jsx'));
const UpdateData = lazy(() => import('./Admin-dashboard/UpdateData.jsx'));
const Signup = lazy(() => import('./pages/Signup.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const AddBanner = lazy(() => import('./Admin-dashboard/AddBanner.jsx'));
const AddCoupon = lazy(() => import('./Admin-dashboard/Coupon.jsx'));
const Shop = lazy(() => import('./component/Shop.jsx'));
const Checkout = lazy(() => import('./pages/CheckOut.jsx'));
const Address = lazy(() => import('./pages/Address.jsx'));
const Orders = lazy(() => import('./pages/Orders.jsx'));
const OrderStatus = lazy(() => import('./Admin-dashboard/Orderstatus.jsx'));
const Account = lazy(() => import('./component/Account.jsx'));
const AdminForgot = lazy(() => import('./pages/AdminForgot.jsx').then(m => ({default: m.AdminForgot})));
const UserForgot = lazy(() => import('./pages/UserForgot.jsx'));
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'));
const ContactMessages = lazy(() => import('./Admin-dashboard/ContactMessage.jsx').then(m => ({default: m.ContactMessages})));

function AdminProtectedRoute({children}) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await axios.get(
          "https://fashionhub-tj47.onrender.com/admin/me",
          {withCredentials: true}
        );

        if (res.data.success === true) {
          setIsAdmin(true);
        }
      } catch (error) {
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdmin();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <AdminProtectedRoute>
                <Dashboard />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/add-cloth"
            element={
              <AdminProtectedRoute>
                <AddCloth />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/add-category"
            element={
              <AdminProtectedRoute>
                <AddCategory />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/add-coupon"
            element={
              <AdminProtectedRoute>
                <AddCoupon />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/manage-data"
            element={
              <AdminProtectedRoute>
                <Manage />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/update/:id"
            element={
              <AdminProtectedRoute>
                <UpdateData />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/Banner"
            element={
              <AdminProtectedRoute>
                <AddBanner />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <AdminProtectedRoute>
                <ContactMessages />
              </AdminProtectedRoute>
            }
          />

          <Route path="/forgot-password" element={<AdminForgot />} />

          <Route
            path="/order-status"
            element={
              <AdminProtectedRoute>
                <OrderStatus />
              </AdminProtectedRoute>
            }
          />

          <Route path="/shop" element={<Shop />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/CatData/:gender/:category" element={<CategoryData />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/delivery-address" element={<Address />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/account" element={<Account />} />
          <Route path="/userforgot" element={<UserForgot />} />

          </Routes>
        </Suspense>
      </BrowserRouter>

      <ToastContainer position="top-center" autoClose={1000} />
    </>
  );
}

export default App;
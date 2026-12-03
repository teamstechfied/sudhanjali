
import { Routes, Route } from "react-router-dom";
import RetailLayout from "../layouts/RetailLayout";
import Home from "../pages/retail/Home";
import Shop from "../pages/retail/Shop";
import ProductDetails from "../pages/retail/ProductDetails";
import Cart from "../pages/retail/Cart";
import Checkout from "../pages/retail/Checkout";
import OrderSuccess from "../pages/retail/OrderSuccess";
import About from "../pages/retail/About";
import Contact from "../pages/retail/Contact";
import Wholesale from "../pages/retail/Wholesale";
import Categories from "../pages/retail/Categories";
import ShippingPolicy from "../pages/retail/ShippingPolicy";
import ReturnPolicy from "../pages/retail/ReturnPolicy";
import PrivacyPolicy from "../pages/retail/PrivacyPolicy";
import TermsConditions from "../pages/retail/TermsConditions";
import MyAccount from "../pages/retail/MyAccount";
import Auth from "../pages/retail/Auth";
import MyOrders from "../pages/retail/MyOrders";
import TrackOrder from "../pages/retail/TrackOrder";
import FAQ from "../pages/retail/FAQ";
import Search from "../pages/retail/Search";
import Blog from "../pages/retail/Blog";

import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminCategories from "../pages/admin/AdminCategories";
import AdminOrders from "../pages/admin/AdminOrders";
import AdminCustomers from "../pages/admin/AdminCustomers";
import AdminBlogs from "../pages/admin/AdminBlogs";


function AppRoutes() {
  return (
    <Routes>
      <Route element={<RetailLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wholesale" element={<Wholesale />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/account" element={<MyAccount />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/search" element={<Search />} />
        <Route path="/blog" element={<Blog />} />
      </Route>

     <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="blogs" element={<AdminBlogs />} />
        </Route>
    </Routes>
  );
}

export default AppRoutes;

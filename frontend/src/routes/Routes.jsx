import { createBrowserRouter, Navigate, Link, useRouteError } from "react-router-dom";
import Root from "../layout/Root";
import DashboardLayout from "../layout/DashboardLayout";
import Home from "../pages/Home";
import Menu from "../pages/Menu";
import Reservation from "../pages/Reservation";
import About from "../pages/About";
import Contact from "../pages/Contact";
import CartAndCheckout from "../pages/CartAndCheckout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import AddProduct from "../pages/AddProduct";
import Products from "../pages/Products";
import Orders from "../pages/Orders";
import Customers from "../pages/Customers";
import Analytics from "../pages/Analytics";
import Settings from "../pages/Settings";
import UpdateProduct from "../pages/UpdateProduct";
import OrderTracking from "../pages/OrderTracking";
import ProtectedRoute from "../components/ProtectedRoute";
import AdminRoute from "../components/AdminRoute";
import LandingPage from "../pages/LandingPage";

const RouteErrorFallback = () => {
    const error = useRouteError();
    const message =
        error?.statusText ||
        error?.message ||
        "An unexpected error occurred while loading this route.";

    return (
        <div className="min-h-screen bg-[#0a0f1e] text-white flex items-center justify-center p-6">
            <div className="max-w-md w-full rounded-2xl border border-white/10 bg-[#101a2f] p-6 text-center space-y-4 shadow-2xl">
                <h2 className="text-xl font-bold text-orange-400">Something went wrong</h2>
                <p className="text-sm text-gray-300 break-words">{message}</p>
                <div className="flex items-center justify-center gap-3 pt-2">
                    <Link
                        to="/demo/login"
                        className="rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition"
                    >
                        Go to Demo Login
                    </Link>
                    <Link
                        to="/"
                        className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-gray-200 hover:bg-white/5 transition"
                    >
                        Landing Page
                    </Link>
                </div>
            </div>
        </div>
    );
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />,
        errorElement: <RouteErrorFallback />,
    },
    {
        path: "/admin",
        element: <Navigate to="/demo/login" replace />,
    },
    {
        path: "/admin/*",
        element: <Navigate to="/demo/login" replace />,
    },
    {
        path: "/demo",
        element: <Root />,
        errorElement: <RouteErrorFallback />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "menu",
                element: <Menu />,
            },
            {
                path: "reservation",
                element: <Reservation />,
            },
            {
                path: "about",
                element: <About />,
            },
            {
                path: "contact",
                element: <Contact />,
            },
            {
                path: "cart-checkout",
                element: <CartAndCheckout />,
            },
            {
                path: "login",
                element: <Login />,
            },
            {
                path: "register",
                element: <Register />,
            },
            {
                path: "track-order",
                element: <OrderTracking />,
            },
        ],
    },
    {
        path: "/demo/dashboard",
        element: (
            <ProtectedRoute>
                <AdminRoute>
                    <DashboardLayout />
                </AdminRoute>
            </ProtectedRoute>
        ),
        errorElement: <RouteErrorFallback />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: "add-product",
                element: <AddProduct />,
            },
            {
                path: "products",
                element: <Products />,
            },
            {
                path: "orders",
                element: <Orders />,
            },
            {
                path: "customers",
                element: <Customers />,
            },
            {
                path: "analytics",
                element: <Analytics />,
            },
            {
                path: "settings",
                element: <Settings />,
            },
            {
                path: "update-product/:id",
                element: <UpdateProduct />,
            },
        ],
    },
    {
        path: "*",
        element: <Navigate to="/" replace />,
    },
]);

export default router;
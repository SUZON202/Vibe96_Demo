import React, { useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";

const DEMO_ADMIN_EMAILS = ["admin@swad.com", "admin@swadgrill.com"];

const AdminRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isAdminLoading, setIsAdminLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        if (loading) return;

        const email = (user?.email || "").trim().toLowerCase();

        // ডেমো অ্যাডমিন ইমেইল হলে ব্যাকএন্ড ছাড়াই সরাসরি অ্যাডমিন অ্যাক্সেস দেবে
        if (email && DEMO_ADMIN_EMAILS.includes(email)) {
            setIsAdmin(true);
            setIsAdminLoading(false);
            return;
        }

        if (!email) {
            setIsAdmin(false);
            setIsAdminLoading(false);
            return;
        }

        const apiBase = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
        if (!apiBase) {
            setIsAdmin(false);
            setIsAdminLoading(false);
            return;
        }

        fetch(`${apiBase}/api/users/admin/${encodeURIComponent(email)}`)
            .then((res) => {
                if (!res.ok) throw new Error("Failed to verify admin status");
                return res.json();
            })
            .then((data) => {
                setIsAdmin(Boolean(data?.admin || data?.isAdmin));
            })
            .catch(() => {
                setIsAdmin(false);
            })
            .finally(() => {
                setIsAdminLoading(false);
            });
    }, [user, loading]);

    if (loading || isAdminLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-[#0a0f1e]">
                <div className="flex flex-col items-center gap-3">
                    <span className="h-10 w-10 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
                    <p className="text-sm font-medium text-gray-300">Verifying Admin Access...</p>
                </div>
            </div>
        );
    }

    if (user && isAdmin) {
        return children;
    }

    return <Navigate to="/demo/login" state={{ from: location }} replace />;
};

export default AdminRoute;
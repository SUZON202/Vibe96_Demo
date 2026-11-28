import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";

const DEMO_ADMIN_EMAILS = ["admin@swad.com", "admin@swadgrill.com"];

const useAdmin = () => {
    const { user, loading } = useContext(AuthContext);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isAdminLoading, setIsAdminLoading] = useState(true);

    useEffect(() => {
        if (loading) return;

        const email = (user?.email || "").toLowerCase();

        // ডেমো অ্যাডমিন ইমেইল হলে ব্যাকএন্ড ছাড়াই সরাসরি অ্যাডমিন অ্যাক্সেস দেবে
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

        const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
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

    return [isAdmin, isAdminLoading];
};

export default useAdmin;
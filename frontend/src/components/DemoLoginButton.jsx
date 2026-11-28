import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Loader2, Sparkles, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { AuthContext } from '../providers/AuthProvider';

const DemoLoginButton = ({ onSuccessRedirect = '/demo/dashboard', onFillCredentials }) => {
    const { signIn } = useContext(AuthContext);
    const [demoLoading, setDemoLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();

    const envDemoEmail = import.meta.env.VITE_DEMO_EMAIL || 'admin@swad.com';
    const envDemoPassword = import.meta.env.VITE_DEMO_PASSWORD || 'swad2019';

    const handleFillOnly = () => {
        if (typeof onFillCredentials === 'function') {
            onFillCredentials(envDemoEmail, envDemoPassword);
        }
        toast.success('Demo email & password filled! Click Sign In.', { duration: 2000 });
    };

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText(envDemoEmail);
        setCopied(true);
        toast.success('Demo email copied!');
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDemoLogin = async () => {
        if (demoLoading) return;

        setDemoLoading(true);
        const toastId = toast.loading('Logging into Demo Account...');

        try {
            let emailToUse = envDemoEmail;
            let passwordToUse = envDemoPassword;

            const baseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
            if (baseUrl && !baseUrl.includes('localhost')) {
                try {
                    const response = await fetch(`${baseUrl}/api/auth/demo-credentials`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                    });

                    if (response.ok) {
                        const data = await response.json();
                        emailToUse = data?.email || emailToUse;
                        passwordToUse = data?.password || passwordToUse;
                    }
                } catch (apiErr) {
                    console.warn('Falling back to default demo credentials:', apiErr);
                }
            }

            if (typeof onFillCredentials === 'function') {
                onFillCredentials(emailToUse, passwordToUse);
            }

            await signIn(emailToUse, passwordToUse);
            toast.dismiss(toastId);
            toast.success('Demo Login Successful!', { icon: '🚀', duration: 2000 });
            navigate(onSuccessRedirect, { replace: true });
        } catch (err) {
            toast.dismiss(toastId);
            console.error('Demo login error:', err);
            toast.error('Demo Login failed. Please check credentials.');
        } finally {
            setDemoLoading(false);
        }
    };

    return (
        <>
            <div className="relative flex items-center py-5">
                <div className="flex-grow border-t border-white/10"></div>
                <span className="flex-shrink-0 mx-4 text-gray-500 text-xs uppercase tracking-wider">Or Quick Demo</span>
                <div className="flex-grow border-t border-white/10"></div>
            </div>

            <div className="rounded-2xl border border-orange-500/25 bg-orange-500/[0.06] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-orange-300 flex items-center gap-1.5">
                        <Sparkles size={14} className="text-orange-400" />
                        Demo Admin Credentials
                    </span>
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Demo Email"
                    >
                        {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                        <span>{envDemoEmail}</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                        type="button"
                        disabled={demoLoading}
                        onClick={handleFillOnly}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] py-3 px-3 text-xs font-semibold text-gray-200 transition hover:border-orange-400/50 hover:bg-white/10 disabled:opacity-60 cursor-pointer"
                    >
                        Fill Demo Email
                    </button>

                    <button
                        type="button"
                        disabled={demoLoading}
                        onClick={handleDemoLogin}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-500 py-3 px-3 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 disabled:opacity-60 cursor-pointer"
                    >
                        {demoLoading ? (
                            <>
                                <Loader2 size={15} className="animate-spin" />
                                Logging in...
                            </>
                        ) : (
                            <>
                                <ShieldCheck size={15} />
                                One-Click Admin Demo
                            </>
                        )}
                    </button>
                </div>
            </div>
        </>
    );
};

export default DemoLoginButton;
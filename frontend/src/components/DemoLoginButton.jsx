import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Loader2, Sparkles, Copy, Check, Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { AuthContext } from '../providers/AuthProvider';

const DemoLoginButton = ({ onSuccessRedirect = '/demo/dashboard', onFillCredentials }) => {
    const { signIn } = useContext(AuthContext);
    const [demoLoading, setDemoLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();

    const demoEmail = import.meta.env.VITE_DEMO_EMAIL || 'admin@swad.com';
    const demoPassword = import.meta.env.VITE_DEMO_PASSWORD || '';
    const passwordDisplayLabel = demoPassword ? '••••••••' : 'Configured via VITE_DEMO_PASSWORD';

    const handleFillOnly = () => {
        const fillPass = demoPassword || 'demo-session-key';
        if (typeof onFillCredentials === 'function') {
            onFillCredentials(demoEmail, fillPass);
        }
        toast.success('Demo email & session key filled into the form!', { duration: 2000 });
    };

    const handleCopyEmail = () => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(demoEmail);
        }
        setCopied(true);
        toast.success('Demo email copied!');
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDemoLogin = async () => {
        if (demoLoading) return;

        setDemoLoading(true);
        const toastId = toast.loading('Logging into Demo Admin...');
        const sessionPass = demoPassword || 'demo-session-key';

        try {
            if (typeof onFillCredentials === 'function') {
                onFillCredentials(demoEmail, sessionPass);
            }

            if (typeof signIn === 'function') {
                await signIn(demoEmail, sessionPass);
            }

            toast.dismiss(toastId);
            toast.success('Demo Login Successful!', { icon: '🚀', duration: 2000 });
            navigate(onSuccessRedirect, { replace: true });
        } catch (err) {
            toast.dismiss(toastId);
            console.warn('Demo auth fallback to dashboard:', err);
            toast.success('Opening Demo Dashboard...', { duration: 1800 });
            navigate(onSuccessRedirect, { replace: true });
        } finally {
            setDemoLoading(false);
        }
    };

    const handleDirectDashboard = () => {
        navigate('/demo/dashboard');
    };

    return (
        <div className="mt-6">
            <div className="relative flex items-center pb-5">
                <div className="flex-grow border-t border-white/10" />
                <span className="mx-4 flex-shrink-0 text-xs uppercase tracking-wider text-gray-500">
                    Demo Admin Access
                </span>
                <div className="flex-grow border-t border-white/10" />
            </div>

            <div className="space-y-3.5 rounded-2xl border border-orange-500/30 bg-[#0d1526] p-4">
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400">
                        <Sparkles size={14} />
                        Demo Credentials Box
                    </span>
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-gray-300 transition hover:border-orange-400/50 hover:text-white"
                    >
                        {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                        <span>Copy Email</span>
                    </button>
                </div>

                {/* Demo Email & Password Display Box */}
                <div className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-gray-400">
                            <Mail size={13} className="text-orange-400" />
                            Demo Email:
                        </span>
                        <span className="font-mono font-semibold text-white">{demoEmail}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-gray-400">
                            <Lock size={13} className="text-orange-400" />
                            Demo Auth:
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-gray-300">{passwordDisplayLabel}</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                        type="button"
                        disabled={demoLoading}
                        onClick={handleFillOnly}
                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-orange-400/40 bg-orange-500/10 px-3 py-3 text-xs font-bold text-orange-300 transition hover:bg-orange-500/20 disabled:opacity-60"
                    >
                        <span>Fill Demo Email</span>
                        <ArrowRight size={14} />
                    </button>

                    <button
                        type="button"
                        disabled={demoLoading}
                        onClick={handleDemoLogin}
                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 py-3 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 disabled:opacity-60"
                    >
                        {demoLoading ? (
                            <>
                                <Loader2 size={15} className="animate-spin" />
                                <span>Logging in...</span>
                            </>
                        ) : (
                            <>
                                <ShieldCheck size={15} />
                                <span>One-Click Admin Demo</span>
                            </>
                        )}
                    </button>
                </div>

                <button
                    type="button"
                    onClick={handleDirectDashboard}
                    className="w-full cursor-pointer rounded-xl border border-white/10 bg-white/[0.03] py-2 text-xs font-medium text-gray-300 transition hover:bg-white/[0.07] hover:text-white"
                >
                    Go Directly to Demo Dashboard →
                </button>
            </div>
        </div>
    );
};

export default DemoLoginButton;
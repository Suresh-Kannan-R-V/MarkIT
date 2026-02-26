import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import toast from "react-hot-toast";
import { Lock, GraduationCap, Activity } from "lucide-react";

export const Login = () => {
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        institutionId: "",
        identifier: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev: typeof formData) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        if (!formData.institutionId || !formData.identifier || !formData.password) {
            toast.error("Complete authorization fields");
            setIsLoading(false);
            return;
        }

        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            if (formData.password === "student123" || formData.password === "admin123") {
                toast.success("Welcome, access granted!");
                navigate("/dashboard");
            } else {
                toast.error("Credential mismatch. Use student123");
            }
        } catch (error) {
            toast.error("Internal verification failure");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fbfcff] flex flex-col items-center justify-center p-6 font-plus">

            <div className="w-full max-w-[420px] space-y-12 animate-in fade-in zoom-in-95 duration-700">

                {/* Logo & Branding */}
                <div className="flex flex-col items-center space-y-6">
                    <div className="w-24 h-24 bg-white rounded-full shadow-[0_10px_40px_rgba(99,102,241,0.15)] flex items-center justify-center border border-slate-50 relative group">
                        <div className="absolute inset-0 bg-primary-500/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                        {/* Calendar Icon from Mockup */}
                        <div className="relative text-primary-500">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                                <path d="M11 14l2 2 4-4"></path>
                            </svg>
                        </div>
                    </div>
                    <div className="text-center space-y-1">
                        <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">MarkIt</h1>
                    </div>
                </div>

                <div className="space-y-3 text-center">
                    <h2 className="text-3xl font-semibold text-slate-800">Welcome Back</h2>
                    <p className="text-slate-400 font-medium text-[14px]">Please enter your credentials to login</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <div className="relative group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-500">
                                <GraduationCap size={20} />
                            </div>
                            <input
                                name="institutionId"
                                placeholder="College Code"
                                value={formData.institutionId}
                                onChange={handleChange}
                                required
                                className="w-full h-16 bg-white rounded-3xl px-16 text-slate-700 font-medium placeholder:text-slate-300 border border-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.02)] focus:shadow-[0_4px_25px_rgba(99,102,241,0.05)] focus:border-primary-500/20 outline-none transition-all"
                            />
                        </div>

                        <div className="relative group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-500/60">
                                <span className="text-xl font-semibold">@</span>
                            </div>
                            <input
                                name="identifier"
                                placeholder="Email Address"
                                value={formData.identifier}
                                onChange={handleChange}
                                required
                                className="w-full h-16 bg-white rounded-3xl px-16 text-slate-700 font-medium placeholder:text-slate-300 border border-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.02)] focus:shadow-[0_4px_25px_rgba(99,102,241,0.05)] focus:border-primary-500/20 outline-none transition-all"
                            />
                        </div>

                        <div className="relative group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-500/60">
                                <Lock size={18} strokeWidth={1.8} />
                            </div>
                            <input
                                name="password"
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full h-16 bg-white rounded-3xl px-16 text-slate-700 font-medium placeholder:text-slate-300 border border-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.02)] focus:shadow-[0_4_25px_rgba(99,102,241,0.05)] focus:border-primary-500/20 outline-none transition-all"
                            />
                            <button type="button" className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary-500 transition-colors">
                                <Activity size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between px-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="w-5 h-5 rounded-md border-2 border-slate-100 bg-white group-hover:border-primary-400 transition-all flex items-center justify-center">
                                <div className="w-2.5 h-2.5 bg-primary-500 rounded-sm scale-0 transition-transform duration-300" />
                            </div>
                            <input type="checkbox" className="hidden" />
                            <span className="text-[13px] font-semibold text-slate-600">Keep me logged in</span>
                        </label>
                        <button type="button" className="text-[13px] font-semibold text-primary-500 hover:underline">Forgot Password?</button>
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-16 bg-[#4f6bff]/90 hover:bg-[#3d58ff] text-white font-semibold text-[14px] uppercase tracking-[0.2em] rounded-3xl shadow-xl shadow-blue-100/50 transition-all active:scale-95 border-none"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            "LOGIN"
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
};

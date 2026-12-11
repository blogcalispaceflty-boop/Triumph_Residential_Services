import { useEffect, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Eye,
    EyeOff,
    Home,
    Lock,
    Mail,
    MapPin,
    ShieldCheck,
} from 'lucide-react';
import InputError from '@/Components/InputError';
import APP_CONFIG from '@/Pages/Config';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 60);
        return () => clearTimeout(timer);
    }, []);

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Sign In" />

            <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-8 font-sans text-heading sm:px-6">
                <main className="w-full max-w-[440px] lg:max-w-[920px]">
                    <div
                        className="relative grid grid-cols-1 overflow-hidden rounded-[24px] border-[1.5px] border-primary/20 bg-white shadow-xl lg:grid-cols-[1.05fr_1fr]"
                        style={{
                            transform: isLoaded ? 'translateY(0)' : 'translateY(16px)',
                            opacity: isLoaded ? 1 : 0,
                            transition: 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    >
                        {/* Left Side Image Panel (Desktop) */}
                        <div className="relative hidden min-h-[540px] flex-col justify-between overflow-hidden bg-primary p-8 text-white lg:flex">
                            <img
                                src="/images/hero/properties/Gateway City Lights.webp"
                                alt="Triumph Residential Services apartment community in Los Angeles"
                                className="inset-0 absolute h-full w-full object-cover object-center"
                            />
                            <div
                                aria-hidden="true"
                                className="inset-0 absolute bg-gradient-to-t from-heading/90 via-heading/45 to-primary/35"
                            />

                            <div className="relative z-10 flex items-center justify-between">
                                <Link href="/" className="inline-flex items-center">
                                    <img
                                        src={APP_CONFIG.DARKLOGO || '/triumph-logo-white.png'}
                                        alt={APP_CONFIG.MANAGED_BY || 'Triumph Residential Services'}
                                        className="h-14 w-auto object-contain"
                                    />
                                </Link>
                            </div>

                            <div className="relative z-10">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                                    <MapPin size={12} className="text-secondary" />
                                    Los Angeles, CA
                                </span>

                                <h2 className="mt-3 font-serif text-[30px] leading-[1.15] font-bold text-white">
                                    Affordable Apartments{' '}
                                    <span className="block font-normal italic text-white/90">
                                        in Los Angeles
                                    </span>
                                </h2>

                                <div aria-hidden="true" className="my-3.5 h-[2px] w-14 rounded-full bg-secondary" />

                                <p className="max-w-[340px] text-[13px] leading-[1.7] text-white/85">
                                    Prioritizing our residents and neighborhoods by simplifying everyday living and fostering welcoming communities.
                                </p>
                            </div>
                        </div>

                        {/* Right Side Login Form */}
                        <div className="relative flex flex-col justify-center px-6 py-7 sm:px-9 sm:py-9">
                            <span aria-hidden="true" className="inset-x-0 top-0 absolute h-[4px] bg-primary lg:hidden" />

                            <div className="mb-5 flex flex-col items-center text-center">
                                <Link href="/" className="mb-3 inline-flex items-center lg:hidden">
                                    <img
                                        src={APP_CONFIG.LOGO}
                                        alt={APP_CONFIG.MANAGED_BY || 'Triumph Residential Services'}
                                        className="h-12 w-auto object-contain"
                                    />
                                </Link>

                                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/[0.08] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-primary uppercase">
                                    <span className="size-1.5 rounded-full bg-secondary" />
                                    Resident Portal
                                </span>

                                <h1 className="mt-3 font-serif text-[28px] font-bold leading-tight tracking-[-0.02em] text-heading sm:text-[32px]">
                                    Welcome{' '}
                                    <span className="font-serif italic font-semibold text-secondary">
                                        Back
                                    </span>
                                </h1>

                                <div aria-hidden="true" className="mx-auto my-3 flex w-full max-w-[200px] items-center">
                                    <span className="h-px flex-1 bg-secondary/60" />
                                    <span className="size-2 shrink-0 rotate-45 border-[1.5px] border-secondary bg-white" />
                                    <span className="h-px flex-1 bg-secondary/60" />
                                </div>

                                <p className="max-w-[340px] text-xs leading-5 text-text">
                                    Sign in to access your {APP_CONFIG.MANAGED_BY || 'Triumph Residential Services'} account.
                                </p>
                            </div>

                            {status && (
                                <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-secondary/20 bg-secondary/10 px-3.5 py-2.5">
                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                                        <CheckCircle2 size={13} strokeWidth={2} />
                                    </div>
                                    <span className="text-xs font-medium text-heading">{status}</span>
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-3.5">
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-heading"
                                    >
                                        Email Address
                                    </label>

                                    <div className="group relative">
                                        <Mail
                                            size={15}
                                            strokeWidth={1.6}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text/70 transition-colors group-focus-within:text-primary"
                                        />

                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            autoComplete="username"
                                            autoFocus
                                            placeholder="Enter your email"
                                            className="w-full rounded-xl border border-primary/20 bg-background/60 py-2.5 pl-10 pr-4 text-sm text-heading outline-none placeholder:text-text/50 transition-all focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
                                        />
                                    </div>

                                    {errors.email && <InputError message={errors.email} className="mt-1" />}
                                </div>

                                <div>
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <label
                                            htmlFor="password"
                                            className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-heading"
                                        >
                                            Password
                                        </label>

                                        {canResetPassword && (
                                            <Link
                                                href={route('password.request')}
                                                className="text-[11px] font-medium text-secondary transition-colors hover:text-primary hover:underline"
                                            >
                                                Forgot password?
                                            </Link>
                                        )}
                                    </div>

                                    <div className="group relative">
                                        <Lock
                                            size={15}
                                            strokeWidth={1.6}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text/70 transition-colors group-focus-within:text-primary"
                                        />

                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            required
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            className="w-full rounded-xl border border-primary/20 bg-background/60 py-2.5 pl-10 pr-10 text-sm text-heading outline-none placeholder:text-text/50 transition-all focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-text/60 transition-colors hover:text-primary"
                                        >
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>

                                    {errors.password && <InputError message={errors.password} className="mt-1" />}
                                </div>

                                <div className="flex items-center justify-between pt-0.5">
                                    <label className="flex cursor-pointer items-center gap-2">
                                        <input
                                            type="checkbox"
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="h-3.5 w-3.5 rounded border-primary/30 text-primary focus:ring-primary/20"
                                        />
                                        <span className="text-[11.5px] text-text">Remember me</span>
                                    </label>

                                    <span className="inline-flex items-center gap-1 text-[10.5px] font-medium uppercase tracking-[0.08em] text-text/70">
                                        <ShieldCheck size={13} strokeWidth={1.6} className="text-primary" />
                                        Secure Login
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="group mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-[11.5px] font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all duration-300 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? (
                                        <>
                                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                            <span>Signing in...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Sign In</span>
                                            <ArrowRight
                                                size={15}
                                                strokeWidth={1.8}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </>
                                    )}
                                </button>
                            </form>

                            <div className="mt-5 flex items-center justify-center border-t border-primary/15 pt-4 text-xs">
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-1.5 font-medium text-text transition-colors hover:text-primary"
                                >
                                    <Home size={14} strokeWidth={1.6} className="text-secondary" />
                                    Back to Home
                                </Link>
                            </div>

                            <p className="mt-3 text-center text-[10.5px] leading-4 text-text/70">
                                By signing in, you agree to our{' '}
                                <Link href="/terms" className="font-medium text-primary hover:text-secondary hover:underline">
                                    Terms
                                </Link>{' '}
                                &{' '}
                                <Link href="/PrivacyPolicy" className="font-medium text-primary hover:text-secondary hover:underline">
                                    Privacy Policy
                                </Link>
                                .
                            </p>
                        </div>
                    </div>

                    <p className="mt-5 text-center text-[11px] text-text/75">
                        © {new Date().getFullYear()} {APP_CONFIG.MANAGED_BY || 'Triumph Residential Services'}. All rights reserved.
                    </p>
                </main>
            </div>
        </>
    );
}

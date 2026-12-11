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
    ShieldCheck,
} from 'lucide-react';
import InputError from '@/Components/InputError';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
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

            <div className="min-h-screen bg-secondary/15 font-sans text-heading">
                <div className="pointer-events-none fixed inset-0 overflow-hidden">
                    <div className="absolute -left-40 -top-40 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />
                    <div className="absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[100px]" />

                    <div
                        className="absolute inset-0 opacity-[0.035]"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgb(var(--color-accent)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-accent)) 1px, transparent 1px)',
                            backgroundSize: '70px 70px',
                        }}
                    />
                </div>

                <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-6 sm:px-6">
                    <div className="w-full max-w-[560px]">
                        <div className="mb-5 flex items-center justify-between px-1">
                            <Link href="/" className="flex items-center">
                                <span className="flex flex-col text-heading leading-none"><span className="font-serif text-3xl font-bold italic">Parkglen</span><span className="mt-1 text-[10px] font-semibold tracking-[0.25em]">APARTMENTS</span></span>
                            </Link>

                            <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />

                                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-heading">
                                    Resident Portal
                                </span>
                            </div>
                        </div>

                        <div
                            className="relative isolate overflow-hidden rounded-[30px] border border-primary/20 bg-background shadow-lg"
                            style={{
                                transform: isLoaded
                                    ? 'translateY(0)'
                                    : 'translateY(18px)',
                                opacity: isLoaded ? 1 : 0,
                                transition:
                                    'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                        >
                            <div className="h-1 bg-primary" />
<svg aria-hidden="true" viewBox="0 0 260 160" className="pointer-events-none absolute bottom-0 right-0 -z-10 h-32 w-52" preserveAspectRatio="none">
    <path className="fill-secondary/40" d="M0 160C90 150 115 70 185 62S245 18 260 0V160Z" />
    <path className="fill-accent/25" d="M70 160C135 132 200 135 260 45V160Z" />
    <path className="stroke-background/80" fill="none" strokeWidth="2" d="M0 160C90 150 115 70 185 62S245 18 260 0" />
</svg>

                            <div className="px-6 py-7 sm:px-9 sm:py-8">
                                <div className="mb-6 text-center">
                                    <div className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-primary">
                                        Welcome back
                                    </div>

                                    <h1 className="font-serif text-3xl font-medium leading-tight tracking-[-0.025em] text-heading sm:text-[36px]">
                                        Your residence{' '}
                                        <span className="font-serif italic font-normal text-primary">
                                            awaits you.
                                        </span>
                                    </h1>
<svg aria-hidden="true" viewBox="0 0 300 16" className="mx-auto my-3 h-4 w-full max-w-[280px] text-primary/50" fill="none" stroke="currentColor"><path d="M0 8H144M156 8H300M150 2L156 8L150 14L144 8Z" /></svg>

                                    <p className="mx-auto mt-2 max-w-[390px] font-sans text-xs leading-5 text-text">
                                        Sign in to access your Parkglen Apartments
                                        account and resident experience.
                                    </p>
                                </div>

                                {status && (
                                    <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-accent/20 bg-secondary/60 px-3.5 py-3">
                                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary">
                                            <CheckCircle2
                                                size={14}
                                                strokeWidth={2}
                                                className="text-background"
                                            />
                                        </div>

                                        <span className="font-sans text-xs font-medium text-heading">
                                            {status}
                                        </span>
                                    </div>
                                )}

                                <form onSubmit={submit} className="space-y-3">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-heading"
                                        >
                                            Email Address
                                        </label>

                                        <div className="group relative">
                                            <Mail
                                                size={16}
                                                strokeWidth={1.5}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-text transition-colors group-focus-within:text-primary"
                                            />

                                            <input
                                                id="email"
                                                type="email"
                                                name="email"
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                autoComplete="username"
                                                autoFocus
                                                placeholder="Enter your email"
                                                className="w-full rounded-xl border border-primary/20 bg-background py-3 pl-9 pr-4 font-sans text-sm text-heading outline-none placeholder:text-text/50 transition-all focus:border-accent focus:ring-3 focus:ring-primary/10"
                                            />
                                        </div>

                                        {errors.email && (
                                            <InputError
                                                message={errors.email}
                                                className="mt-1"
                                            />
                                        )}
                                    </div>

                                    <div>
                                        <div className="mb-1.5 flex items-center justify-between">
                                            <label
                                                htmlFor="password"
                                                className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-heading"
                                            >
                                                Password
                                            </label>

                                            {canResetPassword && (
                                                <Link
                                                    href={route(
                                                        'password.request',
                                                    )}
                                                    className="font-sans text-[10px] font-medium text-primary transition-colors hover:text-heading"
                                                >
                                                    Forgot password?
                                                </Link>
                                            )}
                                        </div>

                                        <div className="group relative">
                                            <Lock
                                                size={16}
                                                strokeWidth={1.5}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-text transition-colors group-focus-within:text-primary"
                                            />

                                            <input
                                                id="password"
                                                type={
                                                    showPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                name="password"
                                                value={data.password}
                                                onChange={(e) =>
                                                    setData(
                                                        'password',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                autoComplete="current-password"
                                                placeholder="Enter your password"
                                                className="w-full rounded-xl border border-primary/20 bg-background py-3 pl-9 pr-10 font-sans text-sm text-heading outline-none placeholder:text-text/50 transition-all focus:border-accent focus:ring-3 focus:ring-primary/10"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword,
                                                    )
                                                }
                                                aria-label={
                                                    showPassword
                                                        ? 'Hide password'
                                                        : 'Show password'
                                                }
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text/60 transition-colors hover:text-primary"
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={16} />
                                                ) : (
                                                    <Eye size={16} />
                                                )}
                                            </button>
                                        </div>

                                        {errors.password && (
                                            <InputError
                                                message={errors.password}
                                                className="mt-1"
                                            />
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between pt-1">
                                        <label className="flex cursor-pointer items-center gap-2">
                                            <input
                                                type="checkbox"
                                                name="remember"
                                                checked={data.remember}
                                                onChange={(e) =>
                                                    setData(
                                                        'remember',
                                                        e.target.checked,
                                                    )
                                                }
                                                className="h-3.5 w-3.5 rounded border-primary/20 text-primary focus:ring-primary/20"
                                            />

                                            <span className="font-sans text-[11px] text-text">
                                                Remember me
                                            </span>
                                        </label>

                                        <div className="flex items-center gap-1.5">
                                            <ShieldCheck
                                                size={13}
                                                strokeWidth={1.5}
                                                className="text-primary"
                                            />

                                            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-text/70">
                                                Secure Login
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-background shadow-md transition-all duration-300 hover:bg-heading disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {processing ? (
                                            <>
                                                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-background/30 border-t-white" />
                                                <span>Signing in...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Sign In</span>

                                                <ArrowRight
                                                    size={15}
                                                    strokeWidth={1.7}
                                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                                />
                                            </>
                                        )}
                                    </button>
                                </form>

                                <div className="my-5 flex items-center gap-3">
                                    <div className="h-px flex-1 bg-primary/20" />

                                    <span className="shrink-0 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-text/70">
                                        Quick Access
                                    </span>

                                    <div className="h-px flex-1 bg-primary/20" />
                                </div>

                                <div className="grid grid-cols-2 gap-2.5">
                                    <Link
                                        href="/"
                                        className="group flex items-center justify-center gap-1.5 rounded-xl border border-primary/20 bg-background px-3 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-heading transition-all hover:border-accent/40 hover:bg-secondary/15"
                                    >
                                        <Home
                                            size={13}
                                            strokeWidth={1.5}
                                            className="text-primary transition-transform group-hover:-translate-y-0.5"
                                        />
                                        Homepage
                                    </Link>

                                    <Link
                                        href="/"
                                        className="flex items-center justify-center rounded-xl border border-primary/20 bg-background px-3 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-heading transition-all hover:border-accent/40 hover:bg-secondary/15"
                                    >
                                        Cancel
                                    </Link>
                                </div>

                                <div className="mt-5 border-t border-primary/20 pt-4 text-center">
                                    <p className="font-sans text-xs text-text">
                                        Don't have an account?{' '}
                                        <Link
                                            href={route('register')}
                                            className="font-semibold text-primary transition-colors hover:text-heading"
                                        >
                                            Request access
                                        </Link>
                                    </p>

                                    <p className="mt-2 font-sans text-[11px] leading-4 text-text/70">
                                        By signing in, you agree to our Terms of
                                        Service and Privacy Policy.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center">
                            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-text">
                                Parkglen Apartments
                            </span>

                            <span className="h-3 w-px bg-primary/20" />

                            <p className="font-serif text-sm italic text-primary">
                                Comfortable Living, Thoughtfully Designed
                            </p>

                            <span className="h-3 w-px bg-primary/20" />

                            <p className="font-sans text-[11px] text-text/70">
                                © {new Date().getFullYear()} Parkglen Apartments
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
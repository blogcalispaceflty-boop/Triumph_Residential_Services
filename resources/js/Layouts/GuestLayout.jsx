import { Link } from '@inertiajs/react';
import APP_CONFIG from '@/Pages/Config';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-8 font-sans text-heading sm:px-6">
            <div className="w-full max-w-md">
                <div className="mb-6 flex items-center justify-between px-1">
                    <Link href="/" className="inline-flex items-center">
                        <img
                            src={APP_CONFIG.LOGO}
                            alt={APP_CONFIG.MANAGED_BY || 'Triumph Residential Services'}
                            className="h-12 w-auto object-contain"
                        />
                    </Link>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/[0.08] px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-primary uppercase">
                        <span className="size-1.5 rounded-full bg-secondary" />
                        Account Portal
                    </span>
                </div>

                <div className="relative overflow-hidden rounded-[24px] border-[1.5px] border-primary/20 bg-white px-6 py-7 shadow-lg sm:px-8">
                    <span aria-hidden="true" className="inset-x-0 top-0 absolute h-[4px] bg-primary" />
                    {children}
                </div>

                <p className="mt-5 text-center text-[11px] text-text/80">
                    © {new Date().getFullYear()} {APP_CONFIG.MANAGED_BY || 'Triumph Residential Services'}. All rights reserved.
                </p>
            </div>
        </div>
    );
}

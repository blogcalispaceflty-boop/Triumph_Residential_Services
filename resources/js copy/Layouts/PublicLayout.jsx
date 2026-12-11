import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import Navbar from "@/Layouts/Navbar";
import Footer from "@/Layouts/Footer";

export default function PublicLayout({ children }) {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    };

    return (
        <div className="bg-background font-sans text-text selection:bg-primary selection:text-background relative isolate flex min-h-screen flex-col overflow-x-clip">
            <Navbar />

            <main id="main-content" className="relative w-full flex-1">
                {children}
            </main>

            <Footer />

            <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
                tabIndex={showScrollTop ? 0 : -1}
                aria-hidden={!showScrollTop}
                className={`group bottom-4 right-4 border-background/80 bg-primary text-background shadow-lg sm:bottom-16 sm:right-12 sm:size-[48px] ease-out hover:-translate-y-1 hover:bg-secondary hover:shadow-xl focus-visible:outline-primary fixed z-[100] grid size-[44px] cursor-pointer place-items-center rounded-full border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-95 ${
                    showScrollTop ? "translate-y-0 visible opacity-100" : "translate-y-5 pointer-events-none invisible opacity-0"
                } `}>
                <ArrowUp size={23} strokeWidth={1.8} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>

            <style>{`
                html {
                    scrollbar-width: thin;
                    scrollbar-color:
                        rgb(var(--color-primary))
                        rgb(var(--color-background));
                }

                html::-webkit-scrollbar {
                    width: 10px;
                    height: 10px;
                }

                html::-webkit-scrollbar-track {
                    background:
                        rgb(var(--color-background));
                }

                html::-webkit-scrollbar-thumb {
                    background:
                        linear-gradient(
                            180deg,
                            rgb(var(--color-primary)),
                            rgb(var(--color-primary) / 0.85)
                        );

                    border: 2px solid
                        rgb(var(--color-background));

                    border-radius: 20px;
                }

                html::-webkit-scrollbar-thumb:hover {
                    background:
                        rgb(var(--color-heading));
                }

                html::-webkit-scrollbar-thumb:active {
                    background:
                        rgb(var(--color-primary));
                }

                html::-webkit-scrollbar-corner {
                    background:
                        rgb(var(--color-background));
                }
            `}</style>
        </div>
    );
}

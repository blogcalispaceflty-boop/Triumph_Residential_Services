import { useEffect, useRef, useState } from "react";
import { usePage } from "@inertiajs/react";
import { ArrowUp } from "lucide-react";

import PublicHead from "@/Components/PublicHead";
import Navbar from "@/Layouts/Navbar";
import Footer from "@/Layouts/Footer";

export default function PublicLayout({ children }) {
    const { url } = usePage();
    const containerRef = useRef(null);
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const root = containerRef.current;
        if (!root || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const main = root.querySelector("#main-content");
        if (!main) return;

        const candidates = new Set();
        const sections = main.querySelectorAll("section");
        sections.forEach((section, index) => {
            if (index > 0) candidates.add(section);
        });

        main.querySelectorAll("article").forEach((card) => candidates.add(card));

        const footer = root.querySelector("footer");
        if (footer) candidates.add(footer);

        const elements = Array.from(candidates);
        if (elements.length === 0) return;

        const viewportThreshold = window.innerHeight * 0.94;
        const toObserve = [];

        elements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top >= viewportThreshold) {
                el.classList.add("scroll-reveal");
                if (el.tagName === "ARTICLE" && el.parentElement) {
                    const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
                    el.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 3) * 70}ms`);
                }
                toObserve.push(el);
            }
        });

        if (toObserve.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
        );

        toObserve.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
            toObserve.forEach((el) => {
                el.classList.remove("scroll-reveal", "is-visible");
                el.style.removeProperty("--reveal-delay");
            });
        };
    }, [url]);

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
        <div ref={containerRef} className="public-site bg-background font-sans text-text selection:bg-primary selection:text-background relative isolate flex min-h-screen flex-col overflow-x-clip">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[120] focus:bg-primary focus:px-4 focus:py-3 focus:text-white">
                Skip to content
            </a>
            <PublicHead />
            <Navbar />

            <main id="main-content" tabIndex={-1} className="relative w-full min-w-0 flex-1 scroll-mt-20">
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
        </div>
    );
}

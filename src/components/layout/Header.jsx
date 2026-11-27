import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { BUSINESS } from "../../data/collections";

export const NAV = [
    { label: "Handicrafts", to: "/handicrafts" },
    { label: "Dry Turmeric", to: "/dry-turmeric" },
    { label: "About Us", to: "/about" },
    { label: "Trade Enquiry", to: "/enquiry" },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    const isActive = (to) => location.pathname === to || (to === "/handicrafts" && location.pathname === "/");

    return (
        <header
            data-testid="site-header"
            className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 border-b ${
                scrolled ? "bg-[#FDFBF7]/90 backdrop-blur-md border-black/10" : "bg-transparent border-transparent"
            }`}
        >
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-20">
                <Link to="/" data-testid="logo-link" className="flex items-center gap-3 group" aria-label="Agatsya International — home">
                    <img src="/assets/logo.png" alt="Agatsya International logo" className="h-11 w-auto transition-transform duration-500 group-hover:scale-105" />
                </Link>

                <nav aria-label="Primary" className="hidden lg:flex items-center gap-10">
                    {NAV.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className={`link-underline text-[13px] uppercase tracking-[0.18em] font-medium transition-colors ${
                                isActive(item.to) ? "text-[#1A362D]" : "text-[#1A1A1A]/60 hover:text-[#1A362D]"
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <a
                        href={BUSINESS.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="nav-whatsapp-button"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1A362D] text-[#FDFBF7] px-5 py-2.5 text-[13px] uppercase tracking-[0.14em] font-medium transition-colors duration-300 hover:bg-[#E0A936] hover:text-[#1A1A1A]"
                    >
                        <MessageCircle size={15} strokeWidth={2} />
                        WhatsApp
                    </a>
                </nav>

                <button
                    type="button"
                    data-testid="mobile-menu-toggle"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                    className="lg:hidden p-2 text-[#1A362D]"
                >
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        aria-label="Mobile"
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="lg:hidden bg-[#FDFBF7] border-b border-black/10 px-6 pb-8 pt-2"
                    >
                        <ul className="space-y-1">
                            {NAV.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                                        className={`block py-3 font-serif-display text-2xl ${
                                            isActive(item.to) ? "text-[#1A362D]" : "text-[#1A1A1A]/70"
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-3">
                                <a
                                    href={BUSINESS.whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="mobile-whatsapp-button"
                                    className="inline-flex items-center gap-2 rounded-full bg-[#1A362D] text-[#FDFBF7] px-5 py-2.5 text-[13px] uppercase tracking-[0.14em] font-medium"
                                >
                                    <MessageCircle size={15} strokeWidth={2} />
                                    WhatsApp
                                </a>
                            </li>
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}

import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, BadgeCheck } from "lucide-react";
import { BUSINESS } from "../../data/collections";
import { NAV } from "./Header";

export default function Footer() {
    return (
        <footer data-testid="site-footer" className="bg-[#122620] text-[#FDFBF7] grain relative">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
                    <div className="md:col-span-5">
                        <img src="/assets/logo.png" alt="Agatsya International logo" className="h-16 w-auto mb-8" />
                        <p className="font-serif-display text-2xl md:text-3xl leading-snug text-[#FDFBF7]/90 max-w-sm">
                            Indian handicrafts and whole dry turmeric, for buyers around the world.
                        </p>
                    </div>

                    <div className="md:col-span-3">
                        <h3 className="text-xs uppercase tracking-[0.22em] text-[#E0A936] mb-6">Explore</h3>
                        <ul className="space-y-3">
                            {NAV.map((item) => (
                                <li key={item.to}>
                                    <Link to={item.to} data-testid={`footer-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`} className="link-underline text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h3 className="text-xs uppercase tracking-[0.22em] text-[#E0A936] mb-6">Contact</h3>
                        <ul className="space-y-4 text-[#FDFBF7]/80">
                            <li className="flex items-start gap-3">
                                <MapPin size={17} className="mt-1 shrink-0 text-[#E0A936]" />
                                <span data-testid="footer-address">
                                    {BUSINESS.proprietor}, Proprietor
                                    <br />
                                    {BUSINESS.address}
                                </span>
                            </li>
                            <li>
                                <a href={BUSINESS.phoneHref} data-testid="footer-phone-link" className="flex items-center gap-3 link-underline w-fit hover:text-[#FDFBF7] transition-colors">
                                    <Phone size={16} className="shrink-0 text-[#E0A936]" />
                                    {BUSINESS.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="flex items-center gap-3 link-underline w-fit hover:text-[#FDFBF7] transition-colors">
                                    <MessageCircle size={16} className="shrink-0 text-[#E0A936]" />
                                    WhatsApp {BUSINESS.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a href={BUSINESS.emailHref} data-testid="footer-email-link" className="flex items-center gap-3 link-underline w-fit hover:text-[#FDFBF7] transition-colors">
                                    <Mail size={16} className="shrink-0 text-[#E0A936]" />
                                    {BUSINESS.email}
                                </a>
                            </li>
                        </ul>
                        <div className="mt-8 flex flex-wrap gap-2">
                            {BUSINESS.registrations.map((r) => (
                                <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-[#FDFBF7]/20 px-3.5 py-1.5 text-xs tracking-wide text-[#FDFBF7]/70">
                                    <BadgeCheck size={13} className="text-[#E0A936]" />
                                    {r}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-[#FDFBF7]/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-[#FDFBF7]/50 tracking-wide">
                    <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
                    <p>Ichalkaranji, Kolhapur, Maharashtra, India</p>
                </div>
            </div>
        </footer>
    );
}

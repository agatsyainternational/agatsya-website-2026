import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle, BadgeCheck, ArrowRight } from "lucide-react";
import { BUSINESS, ABOUT_IMAGE } from "../data/collections";
import { Reveal, Eyebrow } from "../components/Reveal";
import Marquee from "../components/Marquee";

export default function AboutPage() {
    return (
        <>
            <section data-testid="about-hero" className="pt-40 pb-20 md:pt-52 md:pb-28 grain relative">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                    <Reveal>
                        <Eyebrow>About Agatsya International</Eyebrow>
                        <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#1A362D] leading-[1.02] max-w-4xl">
                            Rooted in India.
                        </h1>
                    </Reveal>
                </div>
            </section>

            <section data-testid="about-story" className="pb-24 md:pb-36">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24">
                    <div className="space-y-8">
                        <Reveal>
                            <p className="font-serif-display text-2xl md:text-3xl leading-snug text-[#1A362D]">
                                Agatsya International brings the work of Indian artisans and karigars to international
                                buyers.
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="text-base md:text-lg leading-relaxed text-[#1A1A1A]/70">
                                From hand-shaped terracotta and the needlework of Kashmir to the leatherwork of the
                                Kolhapuri Chappal, our handicraft collections carry the artistry of India’s craft
                                traditions. Kolhapur — our home district — sits at the heart of the Geographical
                                Indication registered footwear tradition, and that closeness to the karigars shapes how
                                we source.
                            </p>
                        </Reveal>
                        <Reveal delay={0.18}>
                            <p className="text-base md:text-lg leading-relaxed text-[#1A1A1A]/70">
                                Our base in Ichalkaranji is just as deliberate for the spice trade. Its proximity to
                                Sangli — a major turmeric trading hub in western Maharashtra — makes it easier for us to
                                coordinate with traders and compare lots, so every export enquiry is answered with the
                                right turmeric at the right specification.
                            </p>
                        </Reveal>
                        <Reveal delay={0.26}>
                            <Link
                                to="/enquiry"
                                data-testid="about-enquiry-cta"
                                className="group inline-flex items-center gap-3 rounded-full bg-[#1A362D] text-[#FDFBF7] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#E0A936] hover:text-[#1A1A1A]"
                            >
                                Start a Trade Enquiry
                                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </Reveal>
                    </div>
                    <Reveal delay={0.12}>
                        <div className="aspect-[4/5] max-h-[600px] w-full overflow-hidden rounded-sm">
                            <img src={ABOUT_IMAGE.src} alt={ABOUT_IMAGE.alt} loading="lazy" className="w-full h-full object-cover" />
                        </div>
                    </Reveal>
                </div>
            </section>

            <Marquee />

            <section data-testid="about-contact" className="py-24 md:py-32 bg-[#F5F2EA]">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                    <Reveal>
                        <Eyebrow>Business details</Eyebrow>
                        <h2 className="font-serif-display text-4xl md:text-5xl tracking-tight text-[#1A362D] leading-tight max-w-2xl">
                            One proprietor, one point of contact.
                        </h2>
                    </Reveal>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Reveal delay={0.05}>
                            <div className="rounded-sm border border-black/10 bg-[#FDFBF7] p-8 h-full">
                                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B07E1F] font-semibold mb-4">Proprietor &amp; address</p>
                                <p className="font-serif-display text-2xl text-[#1A362D]">{BUSINESS.proprietor}</p>
                                <p data-testid="about-address" className="mt-3 flex items-start gap-3 text-[#1A1A1A]/70 text-sm leading-relaxed">
                                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#B07E1F]" />
                                    {BUSINESS.address}
                                </p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {BUSINESS.registrations.map((r) => (
                                        <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-[#1A362D]/20 px-3.5 py-1.5 text-xs tracking-wide text-[#1A362D]">
                                            <BadgeCheck size={13} className="text-[#B07E1F]" />
                                            {r}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.12}>
                            <div className="rounded-sm border border-black/10 bg-[#FDFBF7] p-8 h-full flex flex-col justify-between gap-8">
                                <div>
                                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B07E1F] font-semibold mb-4">Reach us directly</p>
                                    <ul className="space-y-4">
                                        <li>
                                            <a href={BUSINESS.phoneHref} data-testid="about-phone-link" className="flex items-center gap-3 link-underline w-fit text-[#1A362D] font-medium">
                                                <Phone size={16} className="text-[#B07E1F]" />
                                                {BUSINESS.phoneDisplay}
                                            </a>
                                        </li>
                                        <li>
                                            <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" data-testid="about-whatsapp-link" className="flex items-center gap-3 link-underline w-fit text-[#1A362D] font-medium">
                                                <MessageCircle size={16} className="text-[#B07E1F]" />
                                                WhatsApp {BUSINESS.phoneDisplay}
                                            </a>
                                        </li>
                                        <li>
                                            <a href={BUSINESS.emailHref} data-testid="about-email-link" className="flex items-center gap-3 link-underline w-fit text-[#1A362D] font-medium break-all">
                                                <Mail size={16} className="text-[#B07E1F] shrink-0" />
                                                {BUSINESS.email}
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <p className="text-xs text-[#1A1A1A]/50 leading-relaxed">
                                    Registered with IEC, GST and MSME. We work with importers, distributors, retailers
                                    and wholesale buyers.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        </>
    );
}

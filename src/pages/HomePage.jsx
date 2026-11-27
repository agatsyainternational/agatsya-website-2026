import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Phone, MessageCircle, Mail, MapPin, BadgeCheck, Send } from "lucide-react";
import { ABOUT_IMAGE, COLLECTIONS, BUSINESS, TERRACOTTA_CRAFT } from "../data/collections";
import { Reveal, Eyebrow } from "../components/Reveal";
import GalleryModal from "../components/GalleryModal";
import Marquee from "../components/Marquee";
import TradeMap from "../components/TradeMap";

function HeroLine({ children, delay, as: Tag = "span" }) {
    const reduce = useReducedMotion();
    return (
        <span className="reveal-line">
            <motion.span
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
            >
                <Tag>{children}</Tag>
            </motion.span>
        </span>
    );
}

function Hero() {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

    return (
        <section ref={ref} data-testid="hero-section" className="relative min-h-screen flex flex-col lg:flex-row grain">
            <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-16 pt-32 pb-16 lg:py-0">
                <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-xs uppercase tracking-[0.28em] text-[#1A362D]/70 font-medium mb-8 flex items-center gap-3"
                >
                    <span className="inline-block h-px w-12 bg-[#E0A936]" aria-hidden="true" />
                    Agatsya International · Ichalkaranji, India
                </motion.p>

                <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.6rem] leading-[1.02] tracking-tight text-[#1A362D]">
                    <HeroLine delay={0.35}>India’s craft.</HeroLine>
                    <HeroLine delay={0.55}>
                        <em className="text-[#B07E1F] not-italic font-medium italic">India’s spice.</em>
                    </HeroLine>
                </h1>

                <motion.p
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 max-w-md text-base md:text-lg leading-relaxed text-[#1A1A1A]/70"
                >
                    Agatsya International brings Indian handicrafts and whole dry turmeric to importers, distributors,
                    retailers and wholesale buyers — from our home in Ichalkaranji, Kolhapur, to ports around the world.
                </motion.p>

                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-10 flex flex-wrap gap-4"
                >
                    <Link
                        to="/handicrafts"
                        data-testid="hero-explore-handicrafts"
                        className="group inline-flex items-center gap-3 rounded-full bg-[#1A362D] text-[#FDFBF7] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#E0A936] hover:text-[#1A1A1A]"
                    >
                        Explore Handicrafts
                        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                        to="/dry-turmeric"
                        data-testid="hero-discover-turmeric"
                        className="group inline-flex items-center gap-3 rounded-full border border-[#1A362D]/30 text-[#1A362D] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:border-[#1A362D] hover:bg-[#1A362D] hover:text-[#FDFBF7]"
                    >
                        Discover Dry Turmeric
                        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </motion.div>
            </div>

            <div className="lg:w-[46%] relative min-h-[52vh] lg:min-h-screen overflow-hidden flex items-center justify-center">
                <motion.div
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="w-full h-full max-w-[640px] p-8 md:p-14 flex items-center"
                >
                    <motion.div style={{ y: imgY }} className="w-full">
                        <TradeMap className="w-full" />
                    </motion.div>
                </motion.div>
                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.3 }}
                    className="absolute bottom-8 left-6 md:left-10 bg-[#FDFBF7]/92 backdrop-blur px-5 py-4 rounded-sm max-w-[280px]"
                >
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B07E1F] font-semibold mb-1">Global trade</p>
                    <p className="font-serif-display text-lg leading-snug text-[#1A362D]">From India to major ports across the world.</p>
                </motion.div>
            </div>
        </section>
    );
}

function CollectionCard({ collection, index, onOpen }) {
    return (
        <Reveal delay={(index % 3) * 0.12} className="h-full">
            <button
                type="button"
                data-testid={`collection-card-${collection.id}`}
                onClick={() => onOpen(collection)}
                className="group relative block w-full h-full text-left overflow-hidden rounded-sm focus-visible:outline-[#E0A936]"
                aria-label={`Open ${collection.name} gallery`}
            >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE6]">
                    <img
                        src={collection.images[0].src}
                        alt={collection.images[0].alt}
                        loading="lazy"
                        style={collection.cardPos ? { objectPosition: collection.cardPos } : undefined}
                        className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${collection.cardFit === "cover" ? "object-cover" : "object-contain"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#122620]/80 via-[#122620]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[#E0A936] font-semibold mb-2">
                                {String(index + 1).padStart(2, "0")}
                            </p>
                            <h3 className="font-serif-display text-2xl md:text-3xl text-[#FDFBF7] leading-tight">{collection.name}</h3>
                        </div>
                        <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FDFBF7]/40 text-[#FDFBF7] transition-all duration-300 group-hover:bg-[#E0A936] group-hover:border-[#E0A936] group-hover:text-[#122620]">
                            <ArrowUpRight size={17} />
                        </span>
                    </div>
                </div>
            </button>
        </Reveal>
    );
}

function Collections({ onOpen }) {
    return (
        <section data-testid="collections-section" className="py-24 md:py-36">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <Eyebrow>The collections</Eyebrow>
                            <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#1A362D] leading-[1.05]">
                                Made by hand in India.
                            </h2>
                        </Reveal>
                    </div>
                    <div className="lg:col-span-5 flex items-end">
                        <Reveal delay={0.15}>
                            <p className="text-base md:text-lg leading-relaxed text-[#1A1A1A]/65 max-w-md">
                                Every collection begins with the hands of Indian artisans and karigars — potters, weavers,
                                knotters, painters and cobblers whose craft has been passed down for generations.
                            </p>
                        </Reveal>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {COLLECTIONS.map((c, i) => (
                        <CollectionCard key={c.id} collection={c} index={i} onOpen={onOpen} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function TurmericPreview() {
    return (
        <section data-testid="turmeric-preview-section" className="bg-[#1A362D] text-[#FDFBF7] grain relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-24 md:py-36 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
                <Reveal>
                    <div className="relative">
                        <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#EFECE6]">
                            <img
                                src="https://images.unsplash.com/photo-1508789608295-74d550f091e4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwxfHxkcnklMjB0dXJtZXJpYyUyMGZpbmdlcnMlMjBtYWNyb3xlbnwwfHx8fDE3OTU3Nzk1OTV8MA&ixlib=rb-4.1.0&q=85"
                                alt="Whole dried turmeric fingers with a deep golden-orange interior"
                                loading="lazy"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-4 md:-right-6 bg-[#E0A936] text-[#122620] px-5 py-4 rounded-sm">
                            <p className="font-serif-display text-2xl md:text-3xl leading-none">1.5–5%+</p>
                            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold mt-1">Indicative curcumin</p>
                        </div>
                    </div>
                </Reveal>
                <div>
                    <Reveal>
                        <Eyebrow dark>From the spice belt</Eyebrow>
                        <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
                            Indian dry turmeric
                        </h2>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <p className="mt-6 text-base md:text-lg leading-relaxed text-[#FDFBF7]/70 max-w-lg">
                            Whole dried turmeric fingers for wholesale and export — Salem, Erode, Sangli, Rajapuri,
                            Lakadong and Nizamabad, graded and matched to your specification.
                        </p>
                    </Reveal>
                    <Reveal delay={0.22}>
                        <Link
                            to="/dry-turmeric"
                            data-testid="turmeric-preview-cta"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#E0A936] text-[#122620] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#FDFBF7]"
                        >
                            Discover Dry Turmeric
                            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

function AboutPreview() {
    return (
        <section data-testid="about-preview-section" className="py-24 md:py-36 bg-[#F5F2EA]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
                <div>
                    <Reveal>
                        <Eyebrow>About us</Eyebrow>
                        <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#1A362D] leading-[1.05]">
                            Rooted in India.
                        </h2>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <p className="mt-6 text-base md:text-lg leading-relaxed text-[#1A1A1A]/65 max-w-lg">
                            From hand-shaped terracotta to Kashmiri needlework and Kolhapuri leatherwork — we carry the
                            work of Indian artisans and karigars to buyers around the world.
                        </p>
                    </Reveal>
                    <Reveal delay={0.22}>
                        <Link
                            to="/about"
                            data-testid="about-preview-cta"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[#1A362D]/30 text-[#1A362D] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#1A362D] hover:text-[#FDFBF7]"
                        >
                            Our Story
                            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
                <Reveal delay={0.1}>
                    <div className="aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-sm">
                        <img src={ABOUT_IMAGE.src} alt={ABOUT_IMAGE.alt} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

function ContactStrip() {
    return (
        <section data-testid="contact-strip" className="py-20 md:py-28">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                <Reveal>
                    <Eyebrow>Trade contact</Eyebrow>
                    <h2 className="font-serif-display text-3xl md:text-5xl tracking-tight text-[#1A362D] leading-tight max-w-3xl">
                        Tell us what you’re looking to import — we reply with lots, photos and terms.
                    </h2>
                </Reveal>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Reveal delay={0.05}>
                        <a href={BUSINESS.phoneHref} data-testid="contact-phone-link" className="group flex items-center gap-4 rounded-sm border border-black/10 bg-[#FDFBF7] p-6 transition-colors duration-300 hover:border-[#1A362D]">
                            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1A362D] text-[#E0A936] shrink-0"><Phone size={17} /></span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A]/50">Call us</span>
                                <span className="block font-medium text-[#1A362D] mt-0.5">{BUSINESS.phoneDisplay}</span>
                            </span>
                        </a>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-link" className="group flex items-center gap-4 rounded-sm border border-black/10 bg-[#FDFBF7] p-6 transition-colors duration-300 hover:border-[#1A362D]">
                            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1A362D] text-[#E0A936] shrink-0"><MessageCircle size={17} /></span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A]/50">WhatsApp</span>
                                <span className="block font-medium text-[#1A362D] mt-0.5">{BUSINESS.phoneDisplay}</span>
                            </span>
                        </a>
                    </Reveal>
                    <Reveal delay={0.19}>
                        <a href={BUSINESS.emailHref} data-testid="contact-email-link" className="group flex items-center gap-4 rounded-sm border border-black/10 bg-[#FDFBF7] p-6 transition-colors duration-300 hover:border-[#1A362D]">
                            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1A362D] text-[#E0A936] shrink-0"><Mail size={17} /></span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A]/50">Email</span>
                                <span className="block font-medium text-[#1A362D] mt-0.5 break-all">{BUSINESS.email}</span>
                            </span>
                        </a>
                    </Reveal>
                </div>
                <Reveal delay={0.25}>
                    <div className="mt-10 flex flex-col md:flex-row md:items-center gap-6 justify-between rounded-sm bg-[#F5F2EA] border border-black/5 p-6 md:p-8">
                        <div className="flex items-start gap-3 text-[#1A1A1A]/70">
                            <MapPin size={17} className="mt-1 shrink-0 text-[#B07E1F]" />
                            <p data-testid="contact-address" className="text-sm leading-relaxed">
                                {BUSINESS.proprietor}, Proprietor — {BUSINESS.address}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            {BUSINESS.registrations.map((r) => (
                                <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-[#1A362D]/20 px-3.5 py-1.5 text-xs tracking-wide text-[#1A362D]">
                                    <BadgeCheck size={13} className="text-[#B07E1F]" />
                                    {r}
                                </span>
                            ))}
                        </div>
                        <Link
                            to="/enquiry"
                            data-testid="contact-enquiry-cta"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#1A362D] text-[#FDFBF7] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#E0A936] hover:text-[#1A1A1A] shrink-0"
                        >
                            Trade Enquiry
                            <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export default function HomePage() {
    const [gallery, setGallery] = useState(null);
    return (
        <>
            <Hero />
            <Marquee />
            <Collections onOpen={setGallery} />
            <TurmericPreview />
            <AboutPreview />
            <ContactStrip />
            <GalleryModal collection={gallery} onClose={() => setGallery(null)} />
        </>
    );
}

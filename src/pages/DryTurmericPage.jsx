import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { TURMERIC } from "../data/collections";
import { Reveal, Eyebrow } from "../components/Reveal";
import Marquee from "../components/Marquee";

export default function DryTurmericPage() {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

    return (
        <>
            <section ref={ref} data-testid="turmeric-hero" className="relative min-h-[82vh] bg-[#122620] text-[#FDFBF7] grain flex flex-col lg:flex-row">
                <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-16 pt-32 pb-16">
                    <motion.p
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="text-xs uppercase tracking-[0.28em] text-[#E0A936] font-medium mb-8 flex items-center gap-3"
                    >
                        <span className="inline-block h-px w-12 bg-[#E0A936]" aria-hidden="true" />
                        Wholesale &amp; export · Whole fingers
                    </motion.p>
                    <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
                        <span className="reveal-line">
                            <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                                Indian dry
                            </motion.span>
                        </span>
                        <span className="reveal-line">
                            <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                                <em className="text-[#E0A936] italic font-medium">turmeric</em>
                            </motion.span>
                        </span>
                    </h1>
                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-8 max-w-md text-base md:text-lg leading-relaxed text-[#FDFBF7]/70"
                    >
                        {TURMERIC.product} Sourced from India’s finest growing belts, graded lot by lot, and matched to
                        your curcumin, quantity and packaging requirements.
                    </motion.p>
                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-10"
                    >
                        <Link
                            to="/enquiry?product=Dry%20Turmeric"
                            data-testid="turmeric-enquire-button"
                            className="group inline-flex items-center gap-3 rounded-full bg-[#E0A936] text-[#122620] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#FDFBF7]"
                        >
                            Enquire About Turmeric
                            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                </div>
                <div className="lg:w-[46%] relative min-h-[44vh] lg:min-h-0 overflow-hidden">
                    <motion.div
                        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                    >
                        <motion.img
                            src={TURMERIC.images[0].src}
                            alt={TURMERIC.images[0].alt}
                            style={{ y: imgY, scale: 1.15 }}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            <div className="bg-[#122620] text-[#FDFBF7]">
                <Marquee dark />
            </div>

            <section data-testid="varieties-section" className="bg-[#1A362D] text-[#FDFBF7] grain relative py-24 md:py-36">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
                        <div className="lg:col-span-7">
                            <Reveal>
                                <Eyebrow dark>Varieties we source</Eyebrow>
                                <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
                                    Six growing belts, one standard of care.
                                </h2>
                            </Reveal>
                        </div>
                        <div className="lg:col-span-5 flex items-end">
                            <Reveal delay={0.15}>
                                <p className="text-base md:text-lg leading-relaxed text-[#FDFBF7]/65 max-w-md">
                                    {TURMERIC.intro}
                                </p>
                            </Reveal>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                        {TURMERIC.varieties.map((v, i) => (
                            <Reveal key={v} delay={(i % 3) * 0.1}>
                                <div
                                    data-testid={`variety-card-${v.toLowerCase()}`}
                                    className="group rounded-sm border border-[#FDFBF7]/15 bg-[#FDFBF7]/[0.04] p-6 md:p-8 transition-colors duration-300 hover:border-[#E0A936]/60 hover:bg-[#FDFBF7]/[0.07]"
                                >
                                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#E0A936] font-semibold mb-3">
                                        {String(i + 1).padStart(2, "0")}
                                    </p>
                                    <h3 className="font-serif-display text-2xl md:text-3xl leading-tight">{v}</h3>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={0.1}>
                        <div className="mt-12 rounded-sm border border-[#E0A936]/40 bg-[#E0A936]/[0.07] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
                            <p className="font-serif-display text-3xl md:text-4xl text-[#E0A936] leading-none shrink-0">1.5–5%+</p>
                            <p className="text-sm md:text-base leading-relaxed text-[#FDFBF7]/75" data-testid="curcumin-note">
                                {TURMERIC.curcuminNote}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section data-testid="turmeric-process-section" className="py-24 md:py-36">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
                    <div>
                        <Reveal>
                            <Eyebrow>From lot to shipment</Eyebrow>
                            <h2 className="font-serif-display text-4xl md:text-5xl tracking-tight text-[#1A362D] leading-[1.08]">
                                Tell us the lot you need. We do the legwork in Sangli.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.12}>
                            <ul className="mt-8 space-y-5">
                                {[
                                    "Share your preferred variety, target curcumin level, quantity, packaging and destination.",
                                    "We coordinate with traders in and around Sangli — a major turmeric trading hub in western Maharashtra — and compare lots for your enquiry.",
                                    "You receive lot-specific details, photos and terms before you commit.",
                                ].map((step, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <span className="mt-1 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1A362D] text-[#E0A936] shrink-0"><Check size={14} /></span>
                                        <p className="text-base leading-relaxed text-[#1A1A1A]/70">{step}</p>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                        <Reveal delay={0.22}>
                            <Link
                                to="/enquiry?product=Dry%20Turmeric"
                                data-testid="turmeric-process-enquire-button"
                                className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#1A362D] text-[#FDFBF7] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#E0A936] hover:text-[#1A1A1A]"
                            >
                                Enquire About Turmeric
                                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </Reveal>
                    </div>
                    <Reveal delay={0.1}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[3/4] overflow-hidden rounded-sm">
                                <img src={TURMERIC.images[1].src} alt={TURMERIC.images[1].alt} loading="lazy" className="w-full h-full object-cover" />
                            </div>
                            <div className="aspect-[3/4] overflow-hidden rounded-sm mt-10">
                                <img src={TURMERIC.images[2].src} alt={TURMERIC.images[2].alt} loading="lazy" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "../data/collections";
import { Reveal, Eyebrow } from "../components/Reveal";
import GalleryModal from "../components/GalleryModal";
import Marquee from "../components/Marquee";

export default function HandicraftsPage() {
    const [gallery, setGallery] = useState(null);
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

    return (
        <>
            <section ref={ref} data-testid="handicrafts-hero" className="relative min-h-[82vh] flex flex-col lg:flex-row grain">
                <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-16 pt-32 pb-16">
                    <motion.p
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="text-xs uppercase tracking-[0.28em] text-[#1A362D]/70 font-medium mb-8 flex items-center gap-3"
                    >
                        <span className="inline-block h-px w-12 bg-[#E0A936]" aria-hidden="true" />
                        Nine collections · Export ready
                    </motion.p>
                    <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#1A362D]">
                        <span className="reveal-line">
                            <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                                Made by hand
                            </motion.span>
                        </span>
                        <span className="reveal-line">
                            <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                                <em className="text-[#B07E1F] italic font-medium">in India.</em>
                            </motion.span>
                        </span>
                    </h1>
                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-8 max-w-md text-base md:text-lg leading-relaxed text-[#1A1A1A]/70"
                    >
                        The artistry of Indian artisans and karigars — terracotta from the wheel, pashmina from the valley,
                        leather from Kolhapur — curated for importers, distributors and retailers worldwide.
                    </motion.p>
                </div>
                <div className="lg:w-[42%] relative min-h-[44vh] lg:min-h-0 overflow-hidden">
                    <motion.div
                        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                    >
                        <motion.img
                            src="https://images.unsplash.com/photo-1595351298020-038700609878?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwaGFuZHMlMjB3b3JraW5nJTIwcG90dGVyeXxlbnwwfHx8fDE3OTU3Nzk1OTV8MA&ixlib=rb-4.1.0&q=85"
                            alt="An artisan's hands shaping wet clay on a pottery wheel"
                            style={{ y: imgY, scale: 1.15 }}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            <Marquee />

            <section data-testid="collections-grid-section" className="py-24 md:py-36">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                    <Reveal>
                        <Eyebrow>Browse the collections</Eyebrow>
                        <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#1A362D] leading-[1.05] max-w-2xl">
                            Nine crafts, one promise — the hand, not the machine.
                        </h2>
                    </Reveal>
                    <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {COLLECTIONS.map((c, i) => (
                            <Reveal key={c.id} delay={(i % 3) * 0.12} className="h-full">
                                <button
                                    type="button"
                                    data-testid={`collection-card-${c.id}`}
                                    onClick={() => setGallery(c)}
                                    className="group relative block w-full h-full text-left overflow-hidden rounded-sm"
                                    aria-label={`Open ${c.name} gallery`}
                                >
                                    <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE6]">
                                        <img
                                            src={c.images[0].src}
                                            alt={c.images[0].alt}
                                            loading="lazy"
                                            style={c.cardPos ? { objectPosition: c.cardPos } : undefined}
                                            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${c.cardFit === "cover" ? "object-cover" : "object-contain"}`}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#122620]/80 via-[#122620]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                                        <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                                            <div>
                                                <p className="text-[10px] uppercase tracking-[0.24em] text-[#E0A936] font-semibold mb-2">{String(i + 1).padStart(2, "0")}</p>
                                                <h3 className="font-serif-display text-2xl md:text-3xl text-[#FDFBF7] leading-tight">{c.name}</h3>
                                            </div>
                                            <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FDFBF7]/40 text-[#FDFBF7] transition-all duration-300 group-hover:bg-[#E0A936] group-hover:border-[#E0A936] group-hover:text-[#122620]">
                                                <ArrowUpRight size={17} />
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <GalleryModal collection={gallery} onClose={() => setGallery(null)} />
        </>
    );
}

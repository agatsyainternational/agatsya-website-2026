import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export default function GalleryModal({ collection, onClose }) {
    const [index, setIndex] = useState(0);
    const open = Boolean(collection);
    const images = collection?.images || [];

    const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);
    const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length]);

    useEffect(() => {
        if (!open) return;
        setIndex(0);
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose, next, prev]);

    const details = collection?.modalIntro || collection?.intro;
    const highlights = collection?.highlights || ["Handcrafted", "Export-Ready", "Custom Orders"];

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    data-testid="gallery-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${collection.name} gallery`}
                    className="fixed inset-0 z-[90] bg-[#122620] overflow-y-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={onClose}
                >
                    <div className="min-h-full flex flex-col" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between px-6 md:px-12 py-6 shrink-0">
                            <div>
                                <p className="text-[11px] uppercase tracking-[0.24em] text-[#E0A936] mb-1">Collection</p>
                                <h3 className="font-serif-display text-3xl md:text-4xl text-[#FDFBF7]">{collection.name}</h3>
                            </div>
                            <button
                                type="button"
                                data-testid="gallery-close-button"
                                onClick={onClose}
                                aria-label="Close gallery"
                                className="p-3 rounded-full border border-[#FDFBF7]/25 text-[#FDFBF7] hover:bg-[#FDFBF7] hover:text-[#122620] transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 md:px-12 pb-10 items-start">
                            {/* Left: gallery */}
                            <div>
                                <div className="relative w-full h-[44vh] lg:h-[58vh] bg-[#EFECE6] rounded-sm overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.figure
                                            key={index}
                                            className="absolute inset-0"
                                            initial={{ opacity: 0, scale: 1.03 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.99 }}
                                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <img
                                                src={images[index].src}
                                                alt={images[index].alt}
                                                className="w-full h-full object-contain"
                                                data-testid="gallery-main-image"
                                            />
                                            {images[index].name && (
                                                <figcaption className="absolute bottom-4 left-4 bg-[#122620]/85 backdrop-blur px-4 py-2 text-[#FDFBF7] font-serif-display text-lg rounded-sm">
                                                    {images[index].name}
                                                </figcaption>
                                            )}
                                        </motion.figure>
                                    </AnimatePresence>
                                    <button
                                        type="button"
                                        data-testid="gallery-prev-button"
                                        onClick={prev}
                                        aria-label="Previous photo"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#122620]/30 border border-[#122620]/20 text-[#FDFBF7] hover:bg-[#122620] transition-colors"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        type="button"
                                        data-testid="gallery-next-button"
                                        onClick={next}
                                        aria-label="Next photo"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#122620]/30 border border-[#122620]/20 text-[#FDFBF7] hover:bg-[#122620] transition-colors"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                                <div className="mt-4 flex gap-3 overflow-x-auto" role="tablist" aria-label="Gallery photos">
                                    {images.map((img, i) => (
                                        <button
                                            key={img.src}
                                            type="button"
                                            role="tab"
                                            aria-selected={i === index}
                                            aria-label={`Photo ${i + 1}: ${img.alt}`}
                                            data-testid={`gallery-thumb-${i}`}
                                            onClick={() => setIndex(i)}
                                            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-sm bg-[#EFECE6] transition-opacity ${i === index ? "ring-2 ring-[#E0A936]" : "opacity-50 hover:opacity-90"}`}
                                        >
                                            <img src={img.src} alt="" className="h-full w-full object-contain" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Right: details */}
                            <div className="lg:pl-4 lg:sticky lg:top-8">
                                <p className="text-[11px] uppercase tracking-[0.24em] text-[#E0A936] font-semibold mb-4">For global buyers</p>
                                <p className="font-serif-display text-2xl md:text-[1.7rem] leading-snug text-[#FDFBF7] mb-6" data-testid="gallery-description">
                                    {details}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-7" data-testid="gallery-highlights">
                                    {highlights.map((h) => (
                                        <span key={h} className="rounded-full border border-[#E0A936]/60 text-[#E0A936] px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold">
                                            {h}
                                        </span>
                                    ))}
                                </div>

                                {collection.products && (
                                    <div data-testid="gallery-products" className="mb-7">
                                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#FDFBF7]/50 font-semibold mb-3">In this collection</p>
                                        <div className="flex flex-wrap gap-2">
                                            {collection.products.map((p) => (
                                                <span key={p} className="rounded-full border border-[#FDFBF7]/25 px-3.5 py-1.5 text-xs tracking-wide text-[#FDFBF7]/85">
                                                    {p}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {collection.heritage && (
                                    <p className="text-[#FDFBF7]/70 text-sm leading-relaxed border-l-2 border-[#E0A936] pl-4 mb-8" data-testid="gallery-heritage-note">
                                        {collection.heritage}
                                    </p>
                                )}

                                <Link
                                    to={`/enquiry?product=${encodeURIComponent(collection.name)}`}
                                    data-testid="gallery-enquire-button"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E0A936] text-[#122620] px-7 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#FDFBF7]"
                                >
                                    Enquire About This Collection
                                    <ArrowRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

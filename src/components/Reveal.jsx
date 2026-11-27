import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, y = 32, className = "" }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduce ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

export function Eyebrow({ children, dark = false }) {
    return (
        <p className={`text-xs uppercase tracking-[0.24em] font-medium mb-5 flex items-center gap-3 ${dark ? "text-[#E0A936]" : "text-[#1A362D]"}`}>
            <span className={`inline-block h-px w-10 ${dark ? "bg-[#E0A936]" : "bg-[#1A362D]/40"}`} aria-hidden="true" />
            {children}
        </p>
    );
}

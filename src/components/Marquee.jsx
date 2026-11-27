export default function Marquee({ dark = false }) {
    const items = ["Rooted in India", "Exporting Heritage", "Global Standards", "Made by Hand", "Ichalkaranji — Kolhapur"];
    const row = [...items, ...items];
    return (
        <div className={`overflow-hidden py-8 md:py-10 marquee-mask ${dark ? "border-y border-[#FDFBF7]/10" : "border-y border-black/10"}`} aria-hidden="true">
            <div className="animate-marquee flex w-max whitespace-nowrap">
                {row.map((text, i) => (
                    <span key={i} className={`flex items-center font-serif-display text-3xl md:text-5xl tracking-tight ${dark ? "text-[#FDFBF7]/25" : "text-[#1A362D]"}`}>
                        <span className="px-6">{text}</span>
                        <span className="text-xl md:text-2xl text-[#E0A936]">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

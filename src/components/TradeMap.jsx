import { ComposableMap, Geographies, Geography, Line, Marker } from "react-simple-maps";
import { motion, useReducedMotion } from "framer-motion";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const OCEAN_ART = [
    "M 14 62 C 15 61.2 16.2 61.2 17 62 C 17.8 62.8 19 62.8 20 62",
    "M 33 30 C 33.8 29.2 35 29.2 36 30 C 36.8 30.8 38 30.8 39 30",
    "M 45 60 C 45.8 59.2 47 59.2 48 60 C 48.8 60.8 50 60.8 51 60",
    "M 90 47 C 90.8 46.2 92 46.2 93 47 C 93.8 47.8 95 47.8 96 47",
];

const INDIA = [78, 22];

const DESTINATIONS = [
    { label: "USA", coords: [-98, 39], labelXY: [8, 34] },
    { label: "UK", coords: [-0.1276, 51.5072], labelXY: [46, 14] },
    { label: "EUROPE", coords: [10, 50], labelXY: [57, 21] },
    { label: "MIDDLE EAST", coords: [47, 25], labelXY: [50, 31] },
    { label: "RUSSIA", coords: [90, 60], labelXY: [80, 16] },
    { label: "SE ASIA", coords: [103, 8], labelXY: [82, 40] },
    { label: "AUSTRALIA", coords: [134, -25], labelXY: [84, 55] },
];

export default function TradeMap({ className = "" }) {
    const reduce = useReducedMotion();

    return (
        <div className={className} data-testid="hero-trade-map" role="img" aria-label="Hand-drawn world map with animated trade routes radiating from India to the USA, UK, Europe, Middle East, Russia, Southeast Asia and Australia" style={{ position: "relative", aspectRatio: "100/82", paddingTop: "8%" }}>
            <svg viewBox="0 0 100 82" className="absolute inset-0 w-full h-full pointer-events-none z-10" fill="none" aria-hidden="true" style={{ aspectRatio: "100/82" }}>
                {OCEAN_ART.map((d, i) => (
                    <motion.path
                        key={`wave-${i}`}
                        d={d}
                        stroke="#A5785A"
                        strokeWidth="0.35"
                        strokeLinecap="round"
                        opacity="0.55"
                        initial={reduce ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, delay: 1 + i * 0.2, ease: "easeInOut" }}
                    />
                ))}
                {DESTINATIONS.map((dest, i) => (
                    <motion.text
                        key={`label-${dest.label}`}
                        x={dest.labelXY[0]}
                        y={dest.labelXY[1]}
                        fontSize="2.1"
                        letterSpacing="0.35"
                        fill="#6b6558"
                        fontFamily="Outfit, sans-serif"
                        fontWeight="500"
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        transition={{ duration: 0.6, delay: 2.4 + i * 0.18 }}
                    >
                        {dest.label}
                    </motion.text>
                ))}
                <motion.text
                    x="66"
                    y="48"
                    fontSize="2.3"
                    letterSpacing="0.4"
                    fill="#1A362D"
                    fontFamily="'Cormorant Garamond', serif"
                    fontStyle="italic"
                    fontWeight="600"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 2 }}
                >
                    India
                </motion.text>
            </svg>

            <ComposableMap
                projection="geoEquirectangular"
                projectionConfig={{ scale: 100 / (2 * Math.PI), center: [0, 8] }}
                width={100}
                height={50.2778}
                style={{ width: "100%", height: "100%", display: "block" }}
                viewBox="0 0 100 50.2778"
            >
                <Geographies geography={GEO_URL}>
                    {({ geographies }) =>
                        geographies.map((geo, i) => {
                            const isIndia = geo.properties.name === "India";
                            return (
                                <motion.g
                                    key={geo.rsmKey}
                                    initial={reduce ? false : { opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.9, delay: 0.25 + i * 0.012 }}
                                >
                                    <Geography
                                        geography={geo}
                                        fill={isIndia ? "rgba(26,54,45,0.28)" : "rgba(165,120,90,0.08)"}
                                        stroke={isIndia ? "#1A362D" : "#A5785A"}
                                        strokeWidth={isIndia ? 0.6 : 0.3}
                                        style={{
                                            default: { outline: "none" },
                                            hover: { outline: "none" },
                                            pressed: { outline: "none" },
                                        }}
                                    />
                                </motion.g>
                            );
                        })
                    }
                </Geographies>

                {DESTINATIONS.map((dest, i) =>
                    dest.label === "USA" ? (
                        <motion.path
                            key={`route-${dest.label}`}
                            d="M 72.9 19.0 C 60 12 45 10 30 13 C 25 14 22 16 22 19"
                            stroke="#B07E1F"
                            strokeWidth="0.5"
                            strokeDasharray="1.4 1.8"
                            strokeLinecap="round"
                            fill="none"
                            className={reduce ? "" : "route-dash"}
                            initial={reduce ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 2 + i * 0.18 }}
                            style={{ animationDelay: `${i * 0.35}s` }}
                        />
                    ) : (
                        <Line
                            key={`route-${dest.label}`}
                            from={INDIA}
                            to={dest.coords}
                            stroke="#B07E1F"
                            strokeWidth={0.5}
                            strokeDasharray="1.4 1.8"
                            strokeLinecap="round"
                            className={reduce ? "" : "route-dash"}
                            style={{ animationDelay: `${i * 0.35}s` }}
                        />
                    )
                )}

                {DESTINATIONS.map((dest, i) => (
                    <Marker key={`dot-${dest.label}`} coordinates={dest.coords}>
                        <motion.circle
                            r="0.9"
                            fill="#B07E1F"
                            initial={reduce ? false : { scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 2.2 + i * 0.18 }}
                        />
                        {!reduce && (
                            <circle r="0.9" fill="none" stroke="#B07E1F" strokeWidth="0.3" className="dest-pulse" style={{ animationDelay: `${2.2 + i * 0.4}s` }} />
                        )}
                    </Marker>
                ))}

                <Marker coordinates={INDIA}>
                    <motion.circle
                        r="1.4"
                        fill="#1A362D"
                        initial={reduce ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.8 }}
                    />
                    {!reduce && (
                        <circle r="1.4" fill="none" stroke="#1A362D" strokeWidth="0.35" className="dest-pulse" style={{ animationDelay: "1.8s" }} />
                    )}
                </Marker>
            </ComposableMap>
        </div>
    );
}

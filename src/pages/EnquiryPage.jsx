import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { CheckCircle2, Mail, MessageCircle, Send, TriangleAlert } from "lucide-react";
import { BUSINESS, ENQUIRY_PRODUCTS, TURMERIC_VARIETIES, CURCUMIN_OPTIONS, PACKAGING_OPTIONS } from "../data/collections";
import { Reveal, Eyebrow } from "../components/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputClass =
    "w-full bg-transparent border-0 border-b border-black/20 rounded-none px-0 py-3 text-base text-[#1A1A1A] placeholder:text-[#1A1A1A]/35 focus:outline-none focus:border-[#B07E1F] focus:ring-0 transition-colors";

function Field({ label, htmlFor, required, children }) {
    return (
        <div>
            <label htmlFor={htmlFor} className="block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#1A362D]/70 mb-1">
                {label} {required && <span className="text-[#B07E1F]" aria-hidden="true">*</span>}
            </label>
            {children}
        </div>
    );
}

export default function EnquiryPage() {
    const [params] = useSearchParams();
    const initialProduct = params.get("product") || "";
    const [form, setForm] = useState({
        name: "", company: "", email: "", country: "",
        product: ENQUIRY_PRODUCTS.includes(initialProduct) ? initialProduct : initialProduct ? "Other / Multiple products" : "",
        productOther: ENQUIRY_PRODUCTS.includes(initialProduct) ? "" : initialProduct,
        quantity: "", requirements: "", variety: "", curcumin: "", packaging: "",
    });
    const [status, setStatus] = useState("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const isTurmeric = form.product === "Dry Turmeric";
    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const mailtoHref = useMemo(() => {
        const lines = [
            `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`,
            `Destination country: ${form.country}`, `Product / Collection: ${form.product}`,
            form.productOther ? `Details: ${form.productOther}` : "",
            `Estimated quantity: ${form.quantity}`,
            isTurmeric ? `Preferred variety: ${form.variety}` : "",
            isTurmeric ? `Target curcumin level: ${form.curcumin}` : "",
            isTurmeric ? `Packaging: ${form.packaging}` : "",
            "", "Requirements:", form.requirements,
        ].filter((l) => l !== "");
        const subject = `Trade enquiry — ${form.product || "Products"} — ${form.name}`;
        return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    }, [form, isTurmeric]);

    const canSubmit = form.name && form.email && form.country && form.product && !["sending"].includes(status);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!canSubmit) return;
        setStatus("sending");
        setErrorMsg("");
        try {
            await axios.post(`${API}/enquiries`, {
                name: form.name,
                company: form.company,
                email: form.email,
                country: form.country,
                product: form.productOther ? `${form.product} — ${form.productOther}` : form.product,
                quantity: form.quantity,
                requirements: form.requirements,
                variety: isTurmeric ? form.variety || undefined : undefined,
                curcumin: isTurmeric ? form.curcumin || undefined : undefined,
                packaging: isTurmeric ? form.packaging || undefined : undefined,
            });
            setStatus("sent");
        } catch (err) {
            setStatus("error");
            setErrorMsg(err?.response?.data?.detail || "We could not send your enquiry just now.");
        }
    };

    return (
        <>
            <section data-testid="enquiry-hero" className="pt-40 pb-16 md:pt-52 md:pb-24 grain relative">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10">
                    <Reveal>
                        <Eyebrow>Trade enquiry</Eyebrow>
                        <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#1A362D] leading-[1.02] max-w-4xl">
                            Let’s talk trade.
                        </h1>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-[#1A1A1A]/65">
                            Tell us what you’re looking to import. Every enquiry reaches{" "}
                            <a href={BUSINESS.emailHref} className="link-underline text-[#1A362D] font-medium">{BUSINESS.email}</a>{" "}
                            directly — and we reply with lots, photos and terms.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section data-testid="enquiry-form-section" className="pb-24 md:pb-36">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
                    <div className="lg:col-span-7">
                        {status === "sent" ? (
                            <Reveal>
                                <div data-testid="enquiry-success" className="rounded-sm border border-[#1A362D]/20 bg-[#F5F2EA] p-10 md:p-14 text-center">
                                    <CheckCircle2 size={44} className="mx-auto text-[#1A362D]" />
                                    <h2 className="mt-6 font-serif-display text-3xl md:text-4xl text-[#1A362D]">Enquiry received.</h2>
                                    <p className="mt-4 text-[#1A1A1A]/65 max-w-md mx-auto leading-relaxed">
                                        Thank you, {form.name.split(" ")[0]}. Your enquiry has been emailed to our team —
                                        we’ll reply to {form.email} shortly.
                                    </p>
                                    <button
                                        type="button"
                                        data-testid="enquiry-another-button"
                                        onClick={() => { setStatus("idle"); setForm((f) => ({ ...f, requirements: "", quantity: "" })); }}
                                        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#1A362D]/30 px-6 py-3 text-[13px] uppercase tracking-[0.14em] font-semibold text-[#1A362D] transition-colors hover:bg-[#1A362D] hover:text-[#FDFBF7]"
                                    >
                                        Send another enquiry
                                    </button>
                                </div>
                            </Reveal>
                        ) : (
                            <Reveal>
                                <form onSubmit={onSubmit} data-testid="enquiry-form" className="space-y-8" noValidate={false}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <Field label="Full name" htmlFor="enq-name" required>
                                            <input id="enq-name" data-testid="enquiry-name-input" type="text" required value={form.name} onChange={set("name")} className={inputClass} placeholder="Your full name" autoComplete="name" />
                                        </Field>
                                        <Field label="Company" htmlFor="enq-company">
                                            <input id="enq-company" data-testid="enquiry-company-input" type="text" value={form.company} onChange={set("company")} className={inputClass} placeholder="Company or trading name" autoComplete="organization" />
                                        </Field>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <Field label="Work email" htmlFor="enq-email" required>
                                            <input id="enq-email" data-testid="enquiry-email-input" type="email" required value={form.email} onChange={set("email")} className={inputClass} placeholder="name@company.com" autoComplete="email" />
                                        </Field>
                                        <Field label="Destination country" htmlFor="enq-country" required>
                                            <input id="enq-country" data-testid="enquiry-country-input" type="text" required value={form.country} onChange={set("country")} className={inputClass} placeholder="e.g. United Arab Emirates" autoComplete="country-name" />
                                        </Field>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <Field label="Product / Collection" htmlFor="enq-product" required>
                                            <select id="enq-product" data-testid="enquiry-product-select" required value={form.product} onChange={set("product")} className={`${inputClass} bg-transparent`}>
                                                <option value="" disabled>Select a product or collection</option>
                                                {ENQUIRY_PRODUCTS.map((p) => (
                                                    <option key={p} value={p}>{p}</option>
                                                ))}
                                            </select>
                                        </Field>
                                        <Field label="Estimated quantity" htmlFor="enq-quantity">
                                            <input id="enq-quantity" data-testid="enquiry-quantity-input" type="text" value={form.quantity} onChange={set("quantity")} className={inputClass} placeholder="e.g. 5 MT, 500 pieces" />
                                        </Field>
                                    </div>
                                    {form.product === "Other / Multiple products" && (
                                        <Field label="Which products?" htmlFor="enq-product-other">
                                            <input id="enq-product-other" data-testid="enquiry-product-other-input" type="text" value={form.productOther} onChange={set("productOther")} className={inputClass} placeholder="List the products or collections you have in mind" />
                                        </Field>
                                    )}
                                    {isTurmeric && (
                                        <div data-testid="turmeric-fields" className="rounded-sm border border-[#B07E1F]/40 bg-[#F5F2EA] p-6 md:p-8 space-y-8">
                                            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#B07E1F]">Turmeric specifics</p>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                                <Field label="Preferred variety" htmlFor="enq-variety">
                                                    <select id="enq-variety" data-testid="enquiry-variety-select" value={form.variety} onChange={set("variety")} className={`${inputClass} bg-transparent`}>
                                                        <option value="">No preference</option>
                                                        {TURMERIC_VARIETIES.map((v) => (
                                                            <option key={v} value={v}>{v}</option>
                                                        ))}
                                                    </select>
                                                </Field>
                                                <Field label="Target curcumin level" htmlFor="enq-curcumin">
                                                    <select id="enq-curcumin" data-testid="enquiry-curcumin-select" value={form.curcumin} onChange={set("curcumin")} className={`${inputClass} bg-transparent`}>
                                                        <option value="">To be confirmed per lot</option>
                                                        {CURCUMIN_OPTIONS.map((c) => (
                                                            <option key={c} value={c}>{c}</option>
                                                        ))}
                                                    </select>
                                                </Field>
                                                <Field label="Packaging" htmlFor="enq-packaging">
                                                    <select id="enq-packaging" data-testid="enquiry-packaging-select" value={form.packaging} onChange={set("packaging")} className={`${inputClass} bg-transparent`}>
                                                        <option value="">No preference</option>
                                                        {PACKAGING_OPTIONS.map((p) => (
                                                            <option key={p} value={p}>{p}</option>
                                                        ))}
                                                    </select>
                                                </Field>
                                            </div>
                                        </div>
                                    )}
                                    <Field label="Your requirements" htmlFor="enq-requirements">
                                        <textarea id="enq-requirements" data-testid="enquiry-requirements-textarea" rows={5} value={form.requirements} onChange={set("requirements")} className={`${inputClass} resize-y`} placeholder="Grades, certifications you need, timelines, ports — anything that helps us answer precisely." />
                                    </Field>

                                    {status === "error" && (
                                        <div data-testid="enquiry-error" role="alert" className="rounded-sm border border-[#B07E1F]/50 bg-[#B07E1F]/10 p-5 flex items-start gap-3">
                                            <TriangleAlert size={18} className="mt-0.5 shrink-0 text-[#B07E1F]" />
                                            <div className="text-sm leading-relaxed text-[#1A1A1A]/80">
                                                <p className="font-semibold text-[#1A362D]">Your enquiry could not be sent automatically.</p>
                                                <p className="mt-1">{errorMsg} Your details are safe in the form — use “Open Email Draft” below to send them from your email app, or reach us on WhatsApp.</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex flex-wrap items-center gap-4 pt-2">
                                        <button
                                            type="submit"
                                            data-testid="enquiry-submit-button"
                                            disabled={!canSubmit}
                                            className="group inline-flex items-center gap-3 rounded-full bg-[#1A362D] text-[#FDFBF7] px-8 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold transition-colors duration-300 hover:bg-[#E0A936] hover:text-[#1A1A1A] disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            {status === "sending" ? "Sending…" : "Submit Enquiry"}
                                            <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                                        </button>
                                        <a
                                            href={mailtoHref}
                                            data-testid="enquiry-mailto-button"
                                            className="inline-flex items-center gap-2 rounded-full border border-[#1A362D]/30 px-6 py-4 text-[13px] uppercase tracking-[0.14em] font-semibold text-[#1A362D] transition-colors hover:border-[#1A362D] hover:bg-[#1A362D] hover:text-[#FDFBF7]"
                                        >
                                            <Mail size={14} />
                                            Open Email Draft
                                        </a>
                                    </div>
                                </form>
                            </Reveal>
                        )}
                    </div>

                    <div className="lg:col-span-5">
                        <Reveal delay={0.15}>
                            <aside className="rounded-sm bg-[#1A362D] text-[#FDFBF7] p-8 md:p-10 grain relative lg:sticky lg:top-28">
                                <p className="text-[11px] uppercase tracking-[0.22em] text-[#E0A936] font-semibold mb-6">Prefer to talk?</p>
                                <p className="font-serif-display text-2xl md:text-3xl leading-snug">
                                    {BUSINESS.proprietor} personally answers every trade enquiry.
                                </p>
                                <ul className="mt-8 space-y-4 text-[#FDFBF7]/80">
                                    <li>
                                        <a href={BUSINESS.phoneHref} data-testid="enquiry-phone-link" className="flex items-center gap-3 link-underline w-fit hover:text-[#FDFBF7]">
                                            <MessageCircle size={16} className="text-[#E0A936] shrink-0" />
                                            Call / WhatsApp {BUSINESS.phoneDisplay}
                                        </a>
                                    </li>
                                    <li>
                                        <a href={BUSINESS.emailHref} data-testid="enquiry-email-link" className="flex items-center gap-3 link-underline w-fit hover:text-[#FDFBF7] break-all">
                                            <Mail size={16} className="text-[#E0A936] shrink-0" />
                                            {BUSINESS.email}
                                        </a>
                                    </li>
                                </ul>
                                <div className="mt-8 pt-6 border-t border-[#FDFBF7]/15 text-xs text-[#FDFBF7]/55 leading-relaxed">
                                    <p>{BUSINESS.address}</p>
                                    <p className="mt-2">Registered: {BUSINESS.registrations.join(" · ")}</p>
                                </div>
                            </aside>
                        </Reveal>
                    </div>
                </div>
            </section>
        </>
    );
}

import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HomePage from "@/pages/HomePage";
import HandicraftsPage from "@/pages/HandicraftsPage";
import DryTurmericPage from "@/pages/DryTurmericPage";
import AboutPage from "@/pages/AboutPage";
import EnquiryPage from "@/pages/EnquiryPage";

function ScrollManager() {
    const location = useLocation();
    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
        let raf;
        const loop = (t) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
        };
    }, []);
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [location.pathname]);
    return null;
}

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <ScrollManager />
                <Header />
                <main id="main-content">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/handicrafts" element={<HandicraftsPage />} />
                        <Route path="/dry-turmeric" element={<DryTurmericPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/enquiry" element={<EnquiryPage />} />
                        <Route path="*" element={<HomePage />} />
                    </Routes>
                </main>
                <Footer />
            </BrowserRouter>
            <Toaster position="bottom-right" />
        </div>
    );
}

export default App;

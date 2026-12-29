import { useEffect, useState } from "react";
import { Navbar } from "./navbar";
import { Banner } from "./banner";
import { Collection } from "./collection";
import { Category } from "./Category";
import Contact from "./contact";
import About from "./About";
import Welcome from "./Welcome";
import { API_BASE } from "../utlis/apiCache";

export const Home = () => {
    const [pendingSections, setPendingSections] = useState(
        () => new Set(["navbar", "banner", "category", "collection"])
    );
    const [showColdNotice, setShowColdNotice] = useState(false);

    useEffect(() => {
        fetch(`${API_BASE}/health`, { keepalive: true }).catch(() => {});

        const slowTimer = setTimeout(() => {
            setShowColdNotice(true);
        }, 1800);

        const handleSectionLoaded = (event) => {
            const section = event.detail;
            setPendingSections((prev) => {
                if (!prev.has(section)) return prev;
                const updated = new Set(prev);
                updated.delete(section);
                if (updated.size === 0) {
                    clearTimeout(slowTimer);
                    setShowColdNotice(false);
                }
                return updated;
            });
        };

        window.addEventListener("home-section-loaded", handleSectionLoaded);

        return () => {
            clearTimeout(slowTimer);
            window.removeEventListener(
                "home-section-loaded",
                handleSectionLoaded
            );
        };
    }, []);

    return (
        <>
            <Navbar />
            <main className="fh-main-stage">
                <Welcome />
                <Banner />
                <Category />
                <Collection />
                <Contact />
                <About />
            </main>

            {showColdNotice && pendingSections.size > 0 && (
                <div className="fh-coldstart-pill" role="status" aria-live="polite">
                    <span className="fh-coldstart-dot" aria-hidden="true" />
                    <span>Syncing live catalog from server...</span>
                </div>
            )}
        </>
    );
};

import { useState } from "react";
import "./css/welcome.css";

const Welcome = () => {
    const [userName] = useState(() => localStorage.getItem("userName"));
    const [dismissed, setDismissed] = useState(false);

    if (!userName || dismissed) {
        return null;
    }

    return (
        <div className="welcome-wrapper">
            <div className="welcome-banner" role="status">
                <span className="welcome-dot" aria-hidden="true" />
                <span className="welcome-text">
                    Welcome back, <strong>{userName}</strong>
                </span>
                <span className="welcome-divider" aria-hidden="true">•</span>
                <span className="welcome-sub">Curated for your style</span>
                <button
                    type="button"
                    className="welcome-close"
                    onClick={() => setDismissed(true)}
                    aria-label="Dismiss welcome message"
                >
                    ×
                </button>
            </div>
        </div>
    );
};

export default Welcome;

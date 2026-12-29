import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./css/banner.css";
import {
    fetchWithCache,
    getCachedData,
    getUploadUrl
} from "../utlis/apiCache";

export const Banner = () => {
    const navigate = useNavigate();
    const stageRef = useRef(null);

    const [banners, setBanners] = useState(
        () => getCachedData("banners")?.BannerData || []
    );
    const [loading, setLoading] = useState(
        () => !(getCachedData("banners")?.BannerData?.length > 0)
    );

    const GetBanner = async () => {
        try {
            const data = await fetchWithCache("banners", "/getbanner", {
                axiosConfig: { withCredentials: true }
            });
            setBanners(data?.BannerData || []);
        } catch (error) {
            console.log("GET BANNER ERROR:", error);
        } finally {
            setLoading(false);
            window.dispatchEvent(
                new CustomEvent("home-section-loaded", {
                    detail: "banner"
                })
            );
        }
    };

    useEffect(() => {
        GetBanner();
    }, []);

    const handlePointerMove = (e) => {
        const stage = stageRef.current;
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty("--hero-tx", `${(x * 18).toFixed(1)}px`);
        stage.style.setProperty("--hero-ty", `${(y * 12).toFixed(1)}px`);
        stage.style.setProperty("--hero-rx", `${(-y * 3).toFixed(2)}deg`);
        stage.style.setProperty("--hero-ry", `${(x * 3.5).toFixed(2)}deg`);
    };

    const handlePointerLeave = () => {
        const stage = stageRef.current;
        if (!stage) return;
        stage.style.setProperty("--hero-tx", "0px");
        stage.style.setProperty("--hero-ty", "0px");
        stage.style.setProperty("--hero-rx", "0deg");
        stage.style.setProperty("--hero-ry", "0deg");
    };

    if (loading && banners.length === 0) {
        return (
            <section className="fh-hero-shell" aria-label="Featured fashion banner">
                <div className="fh-hero-skeleton fh-skeleton">
                    <div className="fh-hero-skeleton-copy">
                        <div className="fh-skeleton fh-sk-pill" />
                        <div className="fh-skeleton fh-sk-title" />
                        <div className="fh-skeleton fh-sk-sub" />
                        <div className="fh-skeleton fh-sk-btn" />
                    </div>
                </div>
            </section>
        );
    }

    if (banners.length === 0) {
        return null;
    }

    return (
        <section
            className="fh-hero-shell"
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
        >
            <div ref={stageRef} className="fh-hero-3d-stage">
                <div
                    id="fashionHubCarousel"
                    className="carousel slide fashion-carousel"
                    data-bs-ride="carousel"
                >
                    <div className="carousel-indicators">
                        {banners.map((item, index) => (
                            <button
                                key={item._id}
                                type="button"
                                data-bs-target="#fashionHubCarousel"
                                data-bs-slide-to={index}
                                className={index === 0 ? "active" : ""}
                                aria-current={index === 0 ? "true" : undefined}
                                aria-label={`Slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    <div className="carousel-inner">
                        {banners.map((item, index) => (
                            <div
                                key={item._id}
                                className={`carousel-item ${index === 0 ? "active" : ""}`}
                            >
                                <div className="fh-hero-media">
                                    <img
                                        src={getUploadUrl(item.image, "banner")}
                                        className="d-block w-100 bnr-img"
                                        alt={item.title || "FashionHub Banner"}
                                        fetchPriority={index === 0 ? "high" : "auto"}
                                        loading={index === 0 ? "eager" : "lazy"}
                                        decoding="async"
                                    />
                                    <div className="fh-hero-scrim" aria-hidden="true" />
                                </div>

                                <div className="carousel-caption fashion-caption">
                                    <span className="fh-hero-eyebrow">
                                        {item.title}
                                    </span>

                                    <h1>{item.heading}</h1>

                                    <p>{item.description}</p>

                                    <button
                                        type="button"
                                        className="shop-now-btn"
                                        onClick={() => navigate("/shop")}
                                    >
                                        {item.buttonText || "Explore Collection"} →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {banners.length > 1 && (
                        <>
                            <button
                                className="carousel-control-prev"
                                type="button"
                                data-bs-target="#fashionHubCarousel"
                                data-bs-slide="prev"
                                aria-label="Previous banner"
                            >
                                <span className="carousel-control-prev-icon" />
                            </button>

                            <button
                                className="carousel-control-next"
                                type="button"
                                data-bs-target="#fashionHubCarousel"
                                data-bs-slide="next"
                                aria-label="Next banner"
                            >
                                <span className="carousel-control-next-icon" />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Banner;

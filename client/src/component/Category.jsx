import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './css/Category.css';
import { fetchWithCache, getCachedData } from '../utlis/apiCache';

export const Category = () => {
    const navigate = useNavigate();
    const [AllCategory, setAllCategory] = useState(
        () => getCachedData("categories")?.CData || []
    );
    const [loading, setLoading] = useState(
        () => !(getCachedData("categories")?.CData?.length > 0)
    );
    const [showAll, setShowAll] = useState(false);

    const GetAllCategory = async () => {
        try {
            const data = await fetchWithCache("categories", "/getcategory");
            setAllCategory(data?.CData || []);
        } catch (error) {
            console.log("GET CATEGORY ERROR:", error);
        } finally {
            setLoading(false);
            window.dispatchEvent(
                new CustomEvent("home-section-loaded", {
                    detail: "category"
                })
            );
        }
    };

    useEffect(() => {
        GetAllCategory();
    }, []);

    const visibleCategories = showAll
        ? AllCategory
        : AllCategory.slice(0, 6);

    return (
        <section className='Category mt-4'>
            <div className="container">
                <div className="category-heading">
                    <p>EXPLORE OUR COLLECTION</p>

                    <h1>
                        Shop By Category
                    </h1>

                    <span>
                        Find your perfect style from our latest collection
                    </span>
                </div>

                {loading && AllCategory.length === 0 ? (
                    <div className="fh-category-grid mt-4">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <div
                                key={idx}
                                className="fh-skeleton fh-category-skeleton"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="fh-category-grid mt-4">
                        {visibleCategories.map((item, index) => (
                            <button
                                type="button"
                                className="category-grid-card"
                                key={item._id || index}
                                onClick={() =>
                                    navigate(`/CatData/${item.Gender}/${item.CategoryName}`)
                                }
                            >
                                <div className="category-card-content">
                                    <span className="fh-cat-gender">{item.Gender}</span>
                                    <h3>{item.CategoryName}</h3>
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                {AllCategory.length > 6 && (
                    <div className="text-center mt-4 mb-2">
                        <button
                            type="button"
                            className="fh-category-toggle-btn"
                            onClick={() => setShowAll(!showAll)}
                        >
                            {showAll ? "Show Less" : "View All Categories"}
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
};

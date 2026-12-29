
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import { getReviews } from "../utils/reviews";
import Footer from "../Pages/Footer";
import { Search } from "lucide-react";

export default function AllReviews() {
    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [search, setSearch] = useState("");

    // const [editingReview, setEditingReview] = useState(null);
    // const [formData, setFormData] = useState({
    //     name: "",
    //     rating: 5,
    //     comment: "",
    // });

    // Load approved reviews from Supabase
    useEffect(() => {
        let isMounted = true;

        async function loadReviews() {
            try {
                setIsLoading(true);
                setLoadError("");

                const data = await getReviews();

                if (isMounted) {
                    setReviews(data);
                }
            } catch (error) {
                console.error("Failed to load reviews:", error);

                if (isMounted) {
                    setLoadError(
                        "Unable to load reviews. Please try again."
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadReviews();

        return () => {
            isMounted = false;
        };
    }, []);

    // Search reviews by name, date, or comment
    const filteredReviews = useMemo(() => {
        const searchValue = search.trim().toLowerCase();

        if (!searchValue) {
            return reviews;
        }

        return reviews.filter((review) => {
            const name = review.name?.toLowerCase() || "";
            const comment = review.comment?.toLowerCase() || "";

            const date = review.createdAt
                ? new Date(review.createdAt).toLocaleDateString(
                    "en-US",
                    {
                        month: "long",
                        year: "numeric",
                    }
                ).toLowerCase()
                : "";

            return (
                name.includes(searchValue) ||
                comment.includes(searchValue) ||
                date.includes(searchValue)
            );
        });
    }, [reviews, search]);

    // Calculate average rating
    const averageRating = reviews.length
        ? (
            reviews.reduce(
                (total, review) => total + Number(review.rating),
                0
            ) / reviews.length
        ).toFixed(1)
        : "0.0";

    // Open edit modal
    const handleEdit = (review) => {
        setEditingReview(review);

        setFormData({
            name: review.name,
            rating: Number(review.rating),
            comment: review.comment,
        });
    };

    return (
        <>
            <ResponsiveNavbar />

            <section className="space-y-15">

                {/* Header */}
                <div className="relative bg-gradient-to-t from-cyan-800 to-cyan-950 px-5 py-8 md:px-15">

                    <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                        <div>
                            <p className="font-semibold uppercase tracking-widest text-white">
                                Testimonials
                            </p>

                            <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                                All Client Reviews
                            </h1>

                            <p className="mt-2 text-white">
                                Read all feedback shared by our visitors.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/write-review")}
                            className="rounded-full bg-gradient-to-r from-cyan-500 to-cyan-800 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            Write a Review
                        </button>

                    </div>

                    {/* Statistics and Search */}
                    <div className="mb-10 grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-olive-200 p-6 shadow-sm md:grid-cols-2">

                        <div className="flex flex-1 gap-x-10">

                            <div>
                                <p className="text-sm text-slate-600">
                                    Total Reviews
                                </p>

                                <h2 className="mt-1 text-3xl font-bold text-slate-900">
                                    {reviews.length}
                                </h2>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Average Rating
                                </p>

                                <h2 className="mt-1 text-3xl font-bold text-slate-900">
                                    {averageRating}
                                    <span className="ml-2 text-amber-400">
                                        ★
                                    </span>
                                </h2>
                            </div>

                        </div>

                        {/* Interactive Search */}
                        <div className="relative">

                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by name, date, or comment..."
                                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-5 text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                            />

                        </div>

                    </div>

                </div>

                {/* Reviews */}
                <div className="mx-auto max-w-7xl px-5 md:px-12 lg:px-25">

                    {isLoading ? (

                        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">

                            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />

                            <p className="text-slate-500">
                                Loading reviews...
                            </p>

                        </div>

                    ) : loadError ? (

                        <div className="rounded-xl border border-red-200 bg-red-50 py-16 text-center">

                            <h3 className="text-xl font-semibold text-red-700">
                                Unable to Load Reviews
                            </h3>

                            <p className="mt-2 text-red-600">
                                {loadError}
                            </p>

                            <button
                                onClick={() => window.location.reload()}
                                className="mt-5 rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                            >
                                Try Again
                            </button>

                        </div>

                    ) : filteredReviews.length > 0 ? (

                        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {filteredReviews.map((review) => (

                                <article
                                    key={review.id}
                                    className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    {/* Reviewer */}
                                    <div className="flex items-center gap-3">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 text-xl font-bold uppercase text-white">
                                            {review.name?.charAt(0) || "?"}
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate font-bold text-slate-900">
                                                {review.name}
                                            </h3>

                                            <p className="text-xs text-slate-500">
                                                {review.createdAt
                                                    ? new Date(review.createdAt).toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            month: "long",
                                                            year: "numeric",
                                                        }
                                                    )
                                                    : "Date unavailable"}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Rating */}
                                    <div className="mt-4 text-lg text-amber-400">
                                        {"★".repeat(Number(review.rating))}
                                        <span className="text-slate-200">
                                            {"★".repeat(
                                                5 - Number(review.rating)
                                            )}
                                        </span>
                                    </div>

                                    {/* Comment */}
                                    <p className="mt-3 break-words whitespace-pre-line text-[15px] leading-7 text-slate-600">
                                        {review.comment}
                                    </p>

                                    {/* Management */}
                                    <div className="mt-6 border-t border-slate-100 pt-4">

                                        <p className="text-right text-xs text-slate-400">
                                            Review management will be available
                                            after owner authentication is implemented.
                                        </p>

                                    </div>

                                </article>

                            ))}

                        </div>

                    ) : (

                        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">

                            <i className="fa-regular fa-comment-dots mb-4 text-4xl text-slate-300"></i>

                            <h3 className="text-xl font-semibold text-slate-700">
                                {search.trim()
                                    ? "No Matching Reviews Found"
                                    : "No Reviews Available Yet"}
                            </h3>

                            <p className="mt-2 text-slate-500">
                                {search.trim()
                                    ? "Try another name, date, or search term."
                                    : "Be the first person to share your experience."}
                            </p>

                            {search.trim() && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="mt-5 rounded-full bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
                                >
                                    Clear Search
                                </button>
                            )}

                        </div>

                    )}

                    {/* Back Button */}
                    <div className="my-10 mt-10 text-center">

                        <button
                            onClick={() => navigate("/Home")}
                            className="rounded-full border border-teal-600 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white"
                        >
                            ← Back to Portfolio
                        </button>

                    </div>

                </div>

            </section>

            <Footer />

        </>
    );
}

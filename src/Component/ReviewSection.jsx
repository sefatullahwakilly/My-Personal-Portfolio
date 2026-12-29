
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getReviews } from "../utils/reviews";
import { ExternalLink } from "lucide-react";
import { FaPen } from "react-icons/fa";


// Individual Review Card
function ReviewCard({ review }) {
    const commentRef = useRef(null);

    const [expanded, setExpanded] = useState(false);
    const [needsExpansion, setNeedsExpansion] = useState(false);

    useEffect(() => {
        const element = commentRef.current;

        if (!element) return;

        const checkOverflow = () => {
            setNeedsExpansion(
                element.scrollHeight > element.clientHeight + 2
            );
        };

        checkOverflow();

        const observer = new ResizeObserver(checkOverflow);

        observer.observe(element);

        return () => observer.disconnect();

    }, [review.comment, expanded]);

    const date = new Date(review.createdAt);

    const formattedDate = Number.isNaN(date.getTime())
        ? ""
        : date.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
        });

    const reviewerName = review.name || "Anonymous";
    const comment = review.comment || "";
    const rating = Math.min(
        5,
        Math.max(0, Number(review.rating) || 0)
    );

    return (
        <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg">

            {/* Reviewer Information */}
            <div className="flex items-center gap-3">

                {/* Avatar */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 text-xl font-bold uppercase text-white">
                    {reviewerName.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">

                    <h3 className="truncate text-base font-bold text-slate-900">
                        {reviewerName}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2">

                        <span className="text-base tracking-tight text-amber-400">
                            {"★".repeat(rating)}
                            <span className="text-slate-200">
                                {"★".repeat(5 - rating)}
                            </span>
                        </span>

                        <span className="text-xs text-slate-500">
                            {formattedDate}
                        </span>

                    </div>

                </div>

            </div>


            {/* Comment */}
            <div className="mt-4">

                <p
                    ref={commentRef}
                    className={`break-words [overflow-wrap:anywhere] whitespace-pre-line text-[15px] leading-7 text-slate-600 ${
                        expanded ? "" : "line-clamp-3"
                    }`}
                >
                    {comment}
                </p>

                {/* More Button */}
                {needsExpansion && (

                    <button
                        type="button"
                        onClick={() => setExpanded((previous) => !previous)}
                        className="mt-3 text-sm font-semibold text-teal-600 transition hover:text-cyan-700 hover:underline"
                    >
                        {expanded ? "Show Less ↑" : "More"}
                    </button>

                )}

            </div>

        </article>
    );
}


// Main Review Section
export default function ReviewSection() {

    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");


    // Load reviews from Supabase
    const loadReviews = useCallback(async () => {

        try {
            setIsLoading(true);
            setLoadError("");

            const data = await getReviews();

            setReviews(data);

        } catch (error) {

            console.error("Failed to load reviews:", error);

            setLoadError(
                error?.message ||
                "Unable to load reviews. Please try again."
            );

        } finally {
            setIsLoading(false);
        }

    }, []);


    // Initial loading + listen for review updates
    useEffect(() => {

        loadReviews();

        const handleReviewsUpdated = () => {
            loadReviews();
        };

        window.addEventListener(
            "reviews:updated",
            handleReviewsUpdated
        );

        return () => {
            window.removeEventListener(
                "reviews:updated",
                handleReviewsUpdated
            );
        };

    }, [loadReviews]);


    // Latest 6 reviews
    const latestReviews = reviews.slice(0, 6);


    // Average rating
    const averageRating = reviews.length
        ? (
            reviews.reduce(
                (total, review) => total + Number(review.rating),
                0
            ) / reviews.length
        ).toFixed(1)
        : "0.0";


    const filledStars = Math.round(Number(averageRating));


    return (
        <section className="bg-white px-5 py-14 md:px-10 lg:px-16">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

                    {/* Left Side */}
                    <div>

                        <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                            What Clients Say
                        </h2>

                        <div className="mt-3 flex flex-wrap items-center gap-3">

                            <span className="text-3xl font-bold text-slate-900">
                                {averageRating}
                            </span>

                            <span className="text-2xl tracking-wider text-amber-400">
                                {"★".repeat(filledStars)}
                                <span className="text-slate-200">
                                    {"★".repeat(5 - filledStars)}
                                </span>
                            </span>

                        </div>

                        <p className="mt-1 text-sm text-slate-500">
                            Based on {reviews.length} reviews
                        </p>

                    </div>


                    {/* Right Side Buttons */}
                    <div className="flex flex-wrap items-center gap-3">

                        <button
                            type="button"
                            onClick={() => navigate("/all-reviews")}
                            className="group flex items-center gap-2 rounded-full border border-teal-500 px-6 py-3 font-semibold text-teal-700 transition duration-300 hover:bg-teal-50"
                        >
                            See All Reviews

                            <ExternalLink
                                className="duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                size={16}
                            />
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/write-review")}
                            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            Write a Review
                            <FaPen size={18} />
                        </button>

                    </div>

                </div>


                {/* Loading State */}
                {isLoading ? (

                    <div className="rounded-xl border border-slate-200 py-16 text-center">

                        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />

                        <p className="mt-4 text-sm text-slate-500">
                            Loading reviews...
                        </p>

                    </div>

                ) : loadError ? (

                    /* Error State */
                    <div className="rounded-xl border border-red-200 bg-red-50 py-12 text-center">

                        <h3 className="text-xl font-semibold text-red-700">
                            Unable to Load Reviews
                        </h3>

                        <p className="mx-auto mt-2 max-w-lg px-4 text-sm text-red-600">
                            {loadError}
                        </p>

                        <button
                            type="button"
                            onClick={loadReviews}
                            className="mt-5 rounded-full bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
                        >
                            Try Again
                        </button>

                    </div>

                ) : latestReviews.length > 0 ? (

                    /* Review Cards */
                    <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {latestReviews.map((review) => (

                            <ReviewCard
                                key={review.id}
                                review={review}
                            />

                        ))}

                    </div>

                ) : (

                    /* Empty State */
                    <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center">

                        <h3 className="text-xl font-semibold text-slate-700">
                            No Reviews Yet
                        </h3>

                        <p className="mt-2 text-slate-500">
                            Be the first person to share your experience!
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/write-review")}
                            className="mt-5 rounded-full bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
                        >
                            Write the First Review
                        </button>

                    </div>

                )}

            </div>

        </section>
    );
}

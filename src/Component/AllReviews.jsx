
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import {
    getReviews,
    deleteReview,
    updateReview,
} from "../utils/reviews";
import Footer from "../Pages/Footer";
import { Search } from "lucide-react";

export default function AllReviews() {
    const navigate = useNavigate();
    const [reviews, setReviews] = useState([]);
    const [editingReview, setEditingReview] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        rating: 5,
        comment: "",
    });
    useEffect(() => {
        setReviews(getReviews());
    }, []);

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

    // Save edited review
    const handleUpdate = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.comment.trim() ||
            formData.rating < 1 ||
            formData.rating > 5
        ) {
            return;
        }

        const updatedReviews = updateReview(
            editingReview.id,
            formData
        );

        setReviews(updatedReviews);
        setEditingReview(null);
    };

    // Delete review
    const handleDelete = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmed) return;

        deleteReview(id);

        setReviews(getReviews());
    };

    return (
        <>
            <ResponsiveNavbar />

            <section className="space-y-15">
                {/* Header */}
                <div className="bg-gradient-to-t from-cyan-800 to-cyan-950 py-8 px-5 md:px-15 relative">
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
                     {/* Statistics */}
                    <div className="mb-10 grid grid-cols-1 md:grid-cols-2 flex-wrap gap-8 rounded-2xl border border-slate-200 bg-olive-200
                     p-6 shadow-sm">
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
                                    <span className="ml-2 text-amber-400">★</span>
                                </h2>
                            </div>
                        </div>
                        <div className="flex-2 relative">
                            search bar should be interactive
                            <Search className="absolute mt-3 mx-3"/>
                            <input type="search" placeholder="search by name, date..."
                            className="w-full py-3 rounded-full border px-10  pr-4 text-slate-700 " />
                        </div>

                    </div>
                </div>
                <div className="mx-auto  max-w-7xl px-5 md:px-12 lg:px-25">
                    {/* Reviews */}
                    {reviews.length > 0 ? (

                        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {reviews.map((review) => (

                                <article
                                    key={review.id}
                                    className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    {/* Reviewer */}
                                    <div className="flex items-center gap-3">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 text-xl font-bold uppercase text-white">
                                            {review.name.charAt(0)}
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="font-bold text-slate-900">
                                                {review.name}
                                            </h3>

                                            <p className="text-xs text-slate-500">
                                                {new Date(review.createdAt).toLocaleDateString(
                                                    "en-US",
                                                    {
                                                        month: "long",
                                                        year: "numeric",
                                                    }
                                                )}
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
                                    <p className="mt-3 whitespace-pre-line break-words text-[15px] leading-7 text-slate-600">
                                        {review.comment}
                                    </p>

                                    {/* Action Buttons */}
                                    <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">

                                        <button
                                            onClick={() => handleEdit(review)}
                                            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700"
                                        >
                                            <i className="fa-solid fa-pen-to-square"></i>
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(review.id)}
                                            className="flex items-center gap-2 rounded-lg border border-red-100 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50 hover:text-red-700"
                                        >
                                            <i className="fa-regular fa-trash-can"></i>
                                            Delete
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </div>

                    ) : (

                        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
                            <i className="fa-regular fa-comment-dots mb-4 text-4xl text-slate-300"></i>

                            <h3 className="text-xl font-semibold text-slate-700">
                                No reviews available yet.
                            </h3>
                        </div>

                    )}

                    {/* Back Button */}
                    <div className="mt-10 text-center my-10">
                        <button
                            onClick={() => navigate("/Home")}
                            className="rounded-full border border-teal-600 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white"
                        >
                            ← Back to Portfolio
                        </button>
                    </div>

                </div>
            </section>
            <Footer/>

            {/* Edit Review Modal */}
            {editingReview && (

                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 px-4 py-6 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) {
                            setEditingReview(null);
                        }
                    }}
                >

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="edit-review-title"
                        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
                    >

                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">

                            <div>
                                <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
                                    Testimonials
                                </p>

                                <h2
                                    id="edit-review-title"
                                    className="mt-1 text-2xl font-bold text-slate-900"
                                >
                                    Edit Review
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={() => setEditingReview(null)}
                                className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                                aria-label="Close edit review"
                            >
                                <i className="fa-solid fa-xmark text-lg"></i>
                            </button>

                        </div>

                        {/* Edit Form */}
                        <form onSubmit={handleUpdate} className="space-y-5">

                            {/* Name */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Reviewer Name
                                </label>

                                <input
                                    type="text"
                                    required
                                    maxLength={80}
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                                />
                            </div>

                            {/* Rating */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Rating
                                </label>

                                <div className="flex gap-2">

                                    {[1, 2, 3, 4, 5].map((star) => (

                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() =>
                                                setFormData({
                                                    ...formData,
                                                    rating: star,
                                                })
                                            }
                                            className={`text-3xl transition hover:scale-110 ${
                                                star <= formData.rating
                                                    ? "text-amber-400"
                                                    : "text-slate-200"
                                            }`}
                                            aria-label={`Rate ${star} out of 5`}
                                        >
                                            ★
                                        </button>

                                    ))}

                                </div>
                            </div>

                            {/* Comment */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Review Comment
                                </label>

                                <textarea
                                    required
                                    rows={5}
                                    maxLength={1000}
                                    value={formData.comment}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            comment: e.target.value,
                                        })
                                    }
                                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                                />

                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={() => setEditingReview(null)}
                                    className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-teal-700"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                    <Footer/>
                </div>
            )}
        </>
    );
}

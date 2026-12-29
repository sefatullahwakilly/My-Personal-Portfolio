
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import { addReview } from "../utils/reviews";
import Footer from "./Footer";

export default function RightReviewModal() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Submit review
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        setError("");

        try {
            setIsSubmitting(true);

            await addReview({
                name,
                rating,
                comment,
            });

            // Clear form after successful submission
            setName("");
            setRating(5);
            setComment("");

            setSuccess(true);

        } catch (err) {
            console.error("Review submission failed:", err);

            setError(
                err?.message ||
                "Unable to submit your review. Please try again."
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <ResponsiveNavbar />

            <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-12">

                <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:grid-cols-[0.85fr_1.15fr]">

                    {/* LEFT PANEL */}
                    <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-cyan-600 via-teal-600 to-teal-800 p-8 text-white sm:p-12">

                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

                        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

                        <div className="relative z-10">

                            <div className="mb-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl backdrop-blur">
                                ✦
                            </div>

                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-50">
                                Your Feedback Matters
                            </span>

                            <h1 className="mt-7 max-w-md text-4xl font-bold leading-tight sm:text-5xl">
                                Your Experience Helps Me Grow.
                            </h1>

                            <p className="mt-6 max-w-md text-base leading-8 text-cyan-50">
                                Have you experienced my work? I would love
                                to hear your thoughts. Your feedback helps
                                me improve my skills and create better
                                digital experiences.
                            </p>

                            <div className="mt-10 flex items-center gap-3">

                                <div className="flex -space-x-2">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-teal-600 bg-white text-sm font-bold text-teal-700">
                                        F
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-teal-600 bg-cyan-200 text-sm font-bold text-teal-800">
                                        W
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-teal-600 bg-teal-200 text-sm font-bold text-teal-800">
                                        ✦
                                    </div>

                                </div>

                                <p className="text-sm text-cyan-50">
                                    Every opinion matters.
                                </p>

                            </div>

                        </div>

                        <div className="relative z-10 mt-14 border-t border-white/20 pt-6">

                            <p className="font-semibold">
                                Thank you for your time!
                            </p>

                            <p className="mt-1 text-sm text-cyan-100">
                                Your support motivates me to do better.
                            </p>

                        </div>

                    </section>


                    {/* RIGHT PANEL */}
                    <section className="p-6 sm:p-10 lg:p-12">

                        {!success ? (

                            <>
                                {/* FORM HEADING */}
                                <div className="mb-8">

                                    <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
                                        Client Testimonials
                                    </span>

                                    <h2 className="mt-3 text-3xl font-bold text-slate-900">
                                        Write a Review
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        Share your honest experience.
                                        It only takes a minute.
                                    </p>

                                </div>


                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >

                                    {/* NAME */}
                                    <div>

                                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            placeholder="Enter your full name"
                                            maxLength={60}
                                            disabled={isSubmitting}
                                            required
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 disabled:opacity-60"
                                        />

                                    </div>


                                    {/* RATING */}
                                    <div>

                                        <label className="mb-3 block text-sm font-semibold text-slate-700">
                                            How would you rate your experience?
                                        </label>

                                        <div className="flex items-center gap-2">

                                            {[1, 2, 3, 4, 5].map((star) => (

                                                <button
                                                    key={star}
                                                    type="button"
                                                    disabled={isSubmitting}
                                                    onClick={() => setRating(star)}
                                                    aria-label={`Rate ${star} out of 5 stars`}
                                                    aria-pressed={rating === star}
                                                    className={`text-4xl transition duration-200 hover:scale-110 disabled:cursor-not-allowed ${
                                                        star <= rating
                                                            ? "text-amber-400"
                                                            : "text-slate-200 hover:text-amber-300"
                                                    }`}
                                                >
                                                    ★
                                                </button>

                                            ))}

                                            <span className="ml-2 text-sm font-medium text-slate-500">
                                                {rating}/5
                                            </span>

                                        </div>

                                    </div>


                                    {/* COMMENT */}
                                    <div>

                                        <div className="mb-2 flex items-center justify-between">

                                            <label className="text-sm font-semibold text-slate-700">
                                                Your Review
                                            </label>

                                            <span className="text-xs text-slate-400">
                                                Optional formatting with new lines
                                            </span>

                                        </div>

                                        <textarea
                                            value={comment}
                                            onChange={(e) =>
                                                setComment(e.target.value)
                                            }
                                            placeholder="Tell me about your experience..."
                                            rows={6}
                                            maxLength={1000}
                                            disabled={isSubmitting}
                                            required
                                            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 disabled:opacity-60"
                                        />

                                        <p className="mt-2 text-right text-xs text-slate-400">
                                            {comment.length}/1000 characters
                                        </p>

                                    </div>


                                    {/* ERROR */}
                                    {error && (

                                        <div
                                            role="alert"
                                            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                                        >
                                            {error}
                                        </div>

                                    )}


                                    {/* SUBMIT BUTTON */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 px-6 py-4 font-bold text-white shadow-lg shadow-teal-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-600/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                                    >

                                        {isSubmitting
                                            ? "Submitting..."
                                            : "Submit Your Review"
                                        }

                                        {!isSubmitting && (
                                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                                →
                                            </span>
                                        )}

                                    </button>


                                    <p className="text-center text-xs leading-5 text-slate-400">
                                        Thank you for sharing your thoughts
                                        and supporting my work.
                                    </p>

                                </form>

                            </>

                        ) : (

                            /* SUCCESS MESSAGE */
                            <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 text-4xl text-teal-600">
                                    ✓
                                </div>

                                <span className="font-semibold uppercase tracking-widest text-teal-600">
                                    Successfully Submitted
                                </span>

                                <h2 className="mt-4 text-3xl font-bold text-slate-900">
                                    Thank You!
                                </h2>

                                <p className="mt-4 max-w-sm leading-7 text-slate-500">
                                    Your review has been submitted successfully.
                                    It will appear publicly after approval.
                                    Thank you for sharing your experience!
                                </p>

                                <button
                                    type="button"
                                    onClick={() => navigate(-1)}
                                    className="mt-8 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    Back to Portfolio →
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSuccess(false);
                                        setError("");
                                    }}
                                    className="mt-4 text-sm font-semibold text-teal-600 hover:underline"
                                >
                                    Write Another Review
                                </button>

                            </div>

                        )}

                    </section>

                </div>

            </main>

            <Footer />
        </>
    );
}

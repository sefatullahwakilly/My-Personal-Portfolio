
import { supabase } from "./supabase";

// Get all publicly approved reviews
export async function getReviews() {
    const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error loading reviews:", error);
        throw error;
    }

    return (data || []).map((review) => ({
        id: review.id,
        name: review.name,
        rating: Number(review.rating),
        comment: review.comment,
        createdAt: review.created_at,
    }));
}


// Submit a new review
export async function addReview(reviewData) {
    const name = reviewData.name?.trim();
    const comment = reviewData.comment?.trim();
    const rating = Number(reviewData.rating);

    // Validate name
    if (!name) {
        throw new Error("Please enter your name.");
    }

    if (name.length > 60) {
        throw new Error("Your name cannot exceed 60 characters.");
    }

    // Validate comment
    if (!comment) {
        throw new Error("Please write your review.");
    }

    if (comment.length > 1000) {
        throw new Error("Your review cannot exceed 1000 characters.");
    }

    // Validate rating
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        throw new Error("Rating must be between 1 and 5.");
    }

    const { error } = await supabase
        .from("reviews")
        .insert([
            {
                name,
                rating,
                comment,
                status: "pending",
            },
        ]);

    if (error) {
        console.error("Error submitting review:", error);
        throw error;
    }

    // Notify any mounted review components
    // that a new review has been submitted.
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("reviews:updated"));
    }

    return { success: true };
}


// Update review
// Keep unavailable until secure owner authentication exists.
export async function updateReview() {
    throw new Error(
        "Review management requires owner authentication."
    );
}


// Delete review
// Keep unavailable until secure owner authentication exists.
export async function deleteReview() {
    throw new Error(
        "Review management requires owner authentication."
    );
}

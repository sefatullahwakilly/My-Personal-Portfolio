import { supabase } from "./supabase";

// Get approved reviews from Supabase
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

  // Convert database field names to the format used by your React components
  return data.map((review) => ({
    id: review.id,
    name: review.name,
    rating: review.rating,
    comment: review.comment,
    createdAt: review.created_at,
  }));
}

// Submit a new review (it will be pending approval)
export async function addReview(reviewData) {
  const { data, error } = await supabase
    .from("reviews")
    .insert([
      {
        name: reviewData.name.trim(),
        rating: Number(reviewData.rating),
        comment: reviewData.comment.trim(),
      },
    ])
    .select()
    .maybeSingle();

  if (error) {
    console.error("Error submitting review:", error);
    throw error;
  }

  return data;
}

// Admin editing and deletion will be implemented after secure owner login.
export async function updateReview() {
  throw new Error("Review management requires owner authentication.");
}

export async function deleteReview() {
  throw new Error("Review management requires owner authentication.");
}

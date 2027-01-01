
const STORAGE_KEY = "portfolio_reviews";

// Initial reviews (replace these with your real reviews later)
const initialReviews = [
  {
    id: "review-1",
    name: "Ahmad Ahmadi",
    rating: 4,
    comment: "Excellent work! The website design is clean, modern and responsive.",
    createdAt: "2026-10-20T10:00:00.000Z",
  },
  {
    id: "review-2",
    name: "Samadullah",
    rating: 5,
    comment: "Great experience. Professional design and smooth functionality.",
    createdAt: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "review-3",
    name: "Akram Sarwari",
    rating: 4,
    comment: "Very creative work. I really appreciate the attention to detail.",
    createdAt: "2026-09-10T10:00:00.000Z",
  },
  {
    id: "review-4",
    name: "Najib Balkhi",
    rating: 5,
    comment: "A professional developer with excellent frontend skills.",
    createdAt: "2026-08-05T10:00:00.000Z",
  },
];

// Get all reviews
export function getReviews() {
  const storedReviews = localStorage.getItem(STORAGE_KEY);

  if (storedReviews === null) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialReviews));
    return initialReviews;
  }

  try {
    const reviews = JSON.parse(storedReviews);
    return Array.isArray(reviews) ? reviews : initialReviews;
  } catch {
    return initialReviews;
  }
}

// Save a new review
export function addReview(review) {
  const reviews = getReviews();

  const newReview = {
    id: crypto.randomUUID(),
    name: review.name.trim(),
    rating: Number(review.rating),
    comment: review.comment.trim(),
    createdAt: new Date().toISOString(),
  };

  const updatedReviews = [newReview, ...reviews];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));

  return newReview;
}

// Delete a review
export function deleteReview(id) {
  const reviews = getReviews();

  const updatedReviews = reviews.filter(
    (review) => review.id !== id
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
}
// Update an existing review
export function updateReview(id, updatedData) {
  const reviews = getReviews();

  const updatedReviews = reviews.map((review) =>
    review.id === id
      ? {
          ...review,
          name: updatedData.name.trim(),
          rating: Number(updatedData.rating),
          comment: updatedData.comment.trim(),
        }
      : review
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));

  return updatedReviews;
}
"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Star, ThumbsUp, ThumbsDown, MessageSquare, Filter } from "lucide-react"

export default function ReviewsPage() {
  const { user } = useAuth()
  const [filter, setFilter] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: "",
    content: "",
    category: "overall"
  })

  const [reviews] = useState([
    {
      id: "1",
      guestName: "Rahul Sharma",
      roomType: "Deluxe Room",
      rating: 5,
      title: "Excellent Stay!",
      content: "Amazing experience at Sri Kumaran Castle Inn. The staff was very helpful and the room was spotless. Will definitely come back!",
      date: "2026-02-18",
      helpful: 24,
      sentiment: "positive",
      category: "overall",
      verified: true,
      response: "Thank you for your wonderful feedback! We're delighted you enjoyed your stay."
    },
    {
      id: "2",
      guestName: "Priya Patel",
      roomType: "Family Suite",
      rating: 4,
      title: "Great Family Stay",
      content: "The family suite was spacious and well-maintained. Kids loved the amenities. Only issue was the breakfast timing could be better.",
      date: "2026-02-17",
      helpful: 18,
      sentiment: "positive",
      category: "room",
      verified: true,
      response: "We appreciate your feedback and will look into the breakfast timing. Thank you!"
    },
    {
      id: "3",
      guestName: "Amit Kumar",
      roomType: "Standard Room",
      rating: 3,
      title: "Average Experience",
      content: "Room was clean but the AC was not working properly. Staff tried to fix it but couldn't. Location is good though.",
      date: "2026-02-16",
      helpful: 12,
      sentiment: "neutral",
      category: "service",
      verified: true,
      response: "We apologize for the AC issue. Our maintenance team has been notified and will address this immediately."
    },
    {
      id: "4",
      guestName: "Neha Gupta",
      roomType: "Deluxe Room",
      rating: 5,
      title: "Perfect Getaway",
      content: "Beautiful hotel with excellent service. The food was delicious and the spa was very relaxing. Highly recommend!",
      date: "2026-02-15",
      helpful: 31,
      sentiment: "positive",
      category: "dining",
      verified: true,
      response: "Thank you for your kind words! We're glad you enjoyed our dining and spa facilities."
    },
    {
      id: "5",
      guestName: "Vikram Singh",
      roomType: "Standard Room",
      rating: 2,
      title: "Disappointing Stay",
      content: "Room was not ready on time and the staff was not very responsive. The Wi-Fi was also very slow.",
      date: "2026-02-14",
      helpful: 8,
      sentiment: "negative",
      category: "service",
      verified: true,
      response: "We sincerely apologize for the issues you faced. We're addressing the staff training and Wi-Fi concerns."
    }
  ])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600">Login Required</h1>
          <p className="text-muted-foreground">Please login to view and submit reviews</p>
        </div>
      </div>
    )
  }

  const filteredReviews = reviews.filter(review => {
    if (filter === "all") return true
    if (filter === "positive") return review.sentiment === "positive"
    if (filter === "negative") return review.sentiment === "negative"
    if (filter === "neutral") return review.sentiment === "neutral"
    return true
  })

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case "recent":
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case "rating-high":
        return b.rating - a.rating
      case "rating-low":
        return a.rating - b.rating
      case "helpful":
        return b.helpful - a.helpful
      default:
        return 0
    }
  })

  const submitReview = () => {
    if (!newReview.title || !newReview.content) {
      alert("Please fill all required fields")
      return
    }

    alert("Review submitted successfully! Thank you for your feedback.")
    setNewReview({ rating: 5, title: "", content: "", category: "overall" })
    setShowReviewForm(false)
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "text-green-600"
      case "negative": return "text-red-600"
      case "neutral": return "text-yellow-600"
      default: return "text-gray-600"
    }
  }

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "bg-green-100 text-green-800"
      case "negative": return "bg-red-100 text-red-800"
      case "neutral": return "bg-yellow-100 text-yellow-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
  const ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Guest Reviews & Ratings</h1>
        <p className="text-muted-foreground">Read and share experiences at Sri Kumaran Castle Inn</p>
      </div>

      {/* Review Overview */}
      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <div className="p-6 border rounded-lg bg-card">
          <div className="text-center">
            <div className="text-5xl font-bold text-hotel-gold mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex justify-center mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${star <= averageRating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">Based on {reviews.length} reviews</div>
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Rating Distribution</h3>
          <div className="space-y-2">
            {Object.entries(ratingDistribution).reverse().map(([rating, count]) => (
              <div key={rating} className="flex items-center gap-2">
                <span className="text-sm w-8">{rating}</span>
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${(count / reviews.length) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm w-8 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Sentiment Analysis</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Positive:</span>
              <span className="font-medium text-green-600">
                {reviews.filter(r => r.sentiment === "positive").length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Neutral:</span>
              <span className="font-medium text-yellow-600">
                {reviews.filter(r => r.sentiment === "neutral").length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Negative:</span>
              <span className="font-medium text-red-600">
                {reviews.filter(r => r.sentiment === "negative").length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border rounded-md px-4 py-2 bg-background"
          >
            <option value="all">All Reviews</option>
            <option value="positive">Positive</option>
            <option value="negative">Negative</option>
            <option value="neutral">Neutral</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-md px-4 py-2 bg-background"
          >
            <option value="recent">Most Recent</option>
            <option value="rating-high">Highest Rating</option>
            <option value="rating-low">Lowest Rating</option>
            <option value="helpful">Most Helpful</option>
          </select>
        </div>
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90"
        >
          Write a Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="mb-8 p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Share Your Experience</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setNewReview({...newReview, rating: star})}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`h-6 w-6 ${star <= newReview.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) => setNewReview({...newReview, title: e.target.value})}
                className="w-full border rounded-md px-3 py-2 bg-background"
                placeholder="Summarize your experience"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Review</label>
              <textarea
                value={newReview.content}
                onChange={(e) => setNewReview({...newReview, content: e.target.value})}
                className="w-full border rounded-md px-3 py-2 bg-background"
                rows={4}
                placeholder="Tell us about your stay..."
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={submitReview}
                className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90"
              >
                Submit Review
              </button>
              <button
                onClick={() => setShowReviewForm(false)}
                className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.map((review) => (
          <div key={review.id} className="p-6 border rounded-lg bg-card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold">{review.guestName}</h3>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Verified Stay
                    </span>
                  )}
                  <span className={`px-2 py-1 rounded text-xs ${getSentimentBadge(review.sentiment)}`}>
                    {review.sentiment}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {review.roomType} • {review.date}
                  </span>
                </div>
                <h4 className="font-medium mb-2">{review.title}</h4>
                <p className="text-gray-700 mb-3">{review.content}</p>
              </div>
            </div>

            {review.response && (
              <div className="p-4 bg-blue-50 rounded-lg mb-3">
                <div className="text-sm font-medium text-blue-800 mb-1">Hotel Response</div>
                <p className="text-sm text-blue-700">{review.response}</p>
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-hotel-gold">
                  <ThumbsUp className="h-4 w-4" />
                  Helpful ({review.helpful})
                </button>
                <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-hotel-gold">
                  <ThumbsDown className="h-4 w-4" />
                  Not Helpful
                </button>
              </div>
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-hotel-gold">
                <MessageSquare className="h-4 w-4" />
                Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {sortedReviews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No reviews found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

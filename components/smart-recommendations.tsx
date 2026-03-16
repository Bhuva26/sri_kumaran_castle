"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Sparkles, TrendingUp, Users, Calendar } from "lucide-react"

interface Recommendation {
  id: string
  type: "room" | "service" | "dining" | "activity"
  title: string
  description: string
  priority: "high" | "medium" | "low"
  reason: string
  action?: string
  discount?: number
  validUntil?: string
}

export function SmartRecommendations() {
  const { user } = useAuth()
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Generate smart recommendations based on user behavior and time
    const generateRecommendations = () => {
      const now = new Date()
      const hour = now.getHours()
      const dayOfWeek = now.getDay()
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

      const recs: Recommendation[] = []

      // Time-based recommendations
      if (hour >= 6 && hour < 10) {
        // Morning recommendations
        recs.push({
          id: "1",
          type: "dining",
          title: "Breakfast Special",
          description: "Start your day with our complimentary South Indian breakfast buffet",
          priority: "high",
          reason: "It's breakfast time!",
          action: "View Menu",
          validUntil: "10:00 AM"
        })
      } else if (hour >= 12 && hour <= 14) {
        // Lunch recommendations
        recs.push({
          id: "2",
          type: "dining",
          title: "Lunch Combo",
          description: "Enjoy our chef's special Thali with 15% off",
          priority: "medium",
          reason: "Lunch time special",
          action: "Order Now",
          discount: 15,
          validUntil: "3:00 PM"
        })
      } else if (hour >= 18 && hour <= 22) {
        // Dinner recommendations
        recs.push({
          id: "3",
          type: "dining",
          title: "Dinner Experience",
          description: "Romantic dinner with live music - perfect for couples",
          priority: "high",
          reason: "Evening dining experience",
          action: "Reserve Table"
        })
      }

      // Weekend recommendations
      if (isWeekend) {
        recs.push({
          id: "4",
          type: "activity",
          title: "Weekend Special",
          description: "Family package with room upgrade and complimentary activities",
          priority: "high",
          reason: "Weekend special offer",
          action: "Book Now",
          discount: 20
        })
      }

      // Room upgrade recommendations
      if (Math.random() > 0.7) {
        recs.push({
          id: "5",
          type: "room",
          title: "Room Upgrade Available",
          description: "Upgrade to Deluxe Room for just ₹500 extra",
          priority: "medium",
          reason: "Limited availability",
          action: "Upgrade Now"
        })
      }

      // Service recommendations
      if (hour >= 9 && hour <= 17) {
        recs.push({
          id: "6",
          type: "service",
          title: "Spa & Wellness",
          description: "Relax with our traditional Ayurvedic massage",
          priority: "low",
          reason: "Available today",
          action: "Book Session",
          discount: 10
        })
      }

      // Popular recommendations
      recs.push({
        id: "7",
        type: "room",
        title: "Most Popular Room",
        description: "Deluxe Room with city view - our guests' favorite choice",
        priority: "medium",
        reason: "Highly rated by guests",
        action: "View Details"
      })

      setRecommendations(recs)
      setLoading(false)
    }

    generateRecommendations()
  }, [])

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case "room": return "🏠"
      case "dining": return "🍽️"
      case "service": return "💆"
      case "activity": return "🎉"
      default: return "⭐"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800 border-red-200"
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low": return "bg-green-100 text-green-800 border-green-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg border p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-hotel-gold animate-pulse" />
          <span className="text-sm text-gray-600">Generating personalized recommendations...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border p-4">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-hotel-gold" />
        <h3 className="text-lg font-semibold">Smart Recommendations</h3>
        <span className="text-xs bg-hotel-gold/20 text-hotel-gold px-2 py-1 rounded-full">
          AI Powered
        </span>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div key={rec.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="text-2xl">{getRecommendationIcon(rec.type)}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">{rec.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(rec.priority)}`}>
                    {rec.priority}
                  </span>
                  {rec.discount && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {rec.discount}% OFF
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    💡 {rec.reason}
                    {rec.validUntil && ` • Valid until ${rec.validUntil}`}
                  </span>
                  {rec.action && (
                    <button className="text-xs bg-hotel-gold text-white px-3 py-1 rounded hover:bg-hotel-gold/90">
                      {rec.action}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {recommendations.length === 0 && (
        <div className="text-center py-8">
          <Sparkles className="h-12 w-12 text-gray-300 mx-auto mb-2" />
          <p className="text-gray-500">No recommendations available right now</p>
        </div>
      )}

      <div className="mt-4 pt-4 border-t">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            <span>Based on your preferences</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>Popular among guests</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>Time-based suggestions</span>
          </div>
        </div>
      </div>
    </div>
  )
}

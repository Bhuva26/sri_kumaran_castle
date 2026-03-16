"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminAdvancedAnalyticsPage() {
  const { user } = useAuth()
  const [timeRange, setTimeRange] = useState("30days")
  const [selectedMetric, setSelectedMetric] = useState("revenue")

  const [analytics] = useState({
    revenue: {
      total: 450000,
      growth: 12.5,
      byRoomType: {
        standard: 120000,
        deluxe: 180000,
        suite: 150000
      },
      monthly: [
        { month: "Jan", revenue: 38000 },
        { month: "Feb", revenue: 45000 },
        { month: "Mar", revenue: 42000 },
        { month: "Apr", revenue: 48000 },
        { month: "May", revenue: 52000 },
        { month: "Jun", revenue: 49000 }
      ]
    },
    occupancy: {
      current: 78,
      target: 85,
      byFloor: {
        "1st Floor": 82,
        "2nd Floor": 75,
        "3rd Floor": 77
      },
      daily: [
        { date: "2026-02-14", rate: 75 },
        { date: "2026-02-15", rate: 78 },
        { date: "2026-02-16", rate: 82 },
        { date: "2026-02-17", rate: 79 },
        { date: "2026-02-18", rate: 85 },
        { date: "2026-02-19", rate: 78 }
      ]
    },
    bookings: {
      total: 156,
      cancelled: 8,
      noShows: 3,
      bySource: {
        direct: 45,
        website: 78,
        travelAgent: 23,
        walkIn: 10
      },
      byRoomType: {
        standard: 65,
        deluxe: 58,
        suite: 33
      }
    },
    staff: {
      total: 23,
      active: 21,
      departments: {
        housekeeping: 8,
        frontdesk: 5,
        maintenance: 4,
        restaurant: 4
      } as Record<string, number>,
      performance: {
        avgEfficiency: 92.5,
        topPerformer: "Jane Doe",
        needsImprovement: 3
      }
    },
    guests: {
      total: 892,
      returning: 234,
      satisfaction: 4.6,
      byCountry: {
        "India": 678,
        "USA": 89,
        "UK": 67,
        "Other": 58
      } as Record<string, number>
    }
  })

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="text-muted-foreground">Admin access required</p>
        </div>
      </div>
    )
  }

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return "text-green-600"
    if (growth < 0) return "text-red-600"
    return "text-gray-600"
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Advanced Analytics</h1>
        <p className="text-muted-foreground">Comprehensive insights and performance metrics</p>
      </div>

      {/* Time Range and Metric Selection */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
          <option value="90days">Last 90 Days</option>
          <option value="1year">Last Year</option>
        </select>
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="revenue">Revenue Analysis</option>
          <option value="occupancy">Occupancy Trends</option>
          <option value="bookings">Booking Patterns</option>
          <option value="staff">Staff Performance</option>
          <option value="guests">Guest Insights</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          Export Report
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Total Revenue</h3>
          <p className="text-3xl font-bold text-hotel-gold">₹{analytics.revenue.total.toLocaleString('en-IN')}</p>
          <p className={`text-sm ${getGrowthColor(analytics.revenue.growth)}`}>
            {analytics.revenue.growth > 0 ? '+' : ''}{analytics.revenue.growth}% from last month
          </p>
        </div>
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Occupancy Rate</h3>
          <p className="text-3xl font-bold text-hotel-gold">{analytics.occupancy.current}%</p>
          <p className="text-sm text-muted-foreground">Target: {analytics.occupancy.target}%</p>
        </div>
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Total Bookings</h3>
          <p className="text-3xl font-bold text-hotel-gold">{analytics.bookings.total}</p>
          <p className="text-sm text-muted-foreground">This period</p>
        </div>
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Guest Satisfaction</h3>
          <p className="text-3xl font-bold text-hotel-gold">{analytics.guests.satisfaction}/5</p>
          <p className="text-sm text-muted-foreground">Based on reviews</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Revenue Trends</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm mb-2">
              <span>By Room Type:</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Standard:</span>
                <span className="font-medium">₹{(analytics.revenue.byRoomType.standard).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Deluxe:</span>
                <span className="font-medium">₹{(analytics.revenue.byRoomType.deluxe).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Suites:</span>
                <span className="font-medium">₹{(analytics.revenue.byRoomType.suite).toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Monthly Revenue:</div>
              <div className="space-y-1">
                {analytics.revenue.monthly.map((month, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm">{month.month}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-hotel-gold h-2 rounded-full"
                          style={{ width: `${(month.revenue / 52000) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">₹{month.revenue.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Occupancy Chart */}
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Occupancy Analysis</h3>
          <div className="space-y-3">
            <div className="text-sm font-medium mb-2">By Floor:</div>
            <div className="space-y-2">
              {Object.entries(analytics.occupancy.byFloor).map(([floor, rate]: [string, number]) => (
                <div key={floor} className="flex justify-between items-center">
                  <span className="text-sm">{floor}:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${rate}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{rate}%</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Daily Occupancy:</div>
              <div className="space-y-1">
                {analytics.occupancy.daily.map((day, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm">{day.date}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${day.rate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{day.rate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Staff Performance */}
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Staff Overview</h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{analytics.staff.total}</div>
                <div className="text-sm text-muted-foreground">Total Staff</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{analytics.staff.active}</div>
                <div className="text-sm text-muted-foreground">Active Today</div>
              </div>
            </div>
            
            <div className="text-sm font-medium mb-2">By Department:</div>
            <div className="space-y-2">
              {analytics.staff.departments.map((dept: { id: string; name: string; staff: number; avgEfficiency: number }) => (
                <div key={dept.id} className="flex justify-between items-center">
                  <span className="text-sm">{dept.name}:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{dept.staff}</span>
                    <span className="text-xs text-muted-foreground">({dept.avgEfficiency}% avg)</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium">Top Performer:</div>
              <div className="text-lg font-semibold text-blue-600">{analytics.staff.performance.topPerformer}</div>
              <div className="text-sm text-muted-foreground">Efficiency: 96%</div>
            </div>
          </div>
        </div>

        {/* Guest Insights */}
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Guest Analytics</h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{analytics.guests.total}</div>
                <div className="text-sm text-muted-foreground">Total Guests</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{analytics.guests.returning}</div>
                <div className="text-sm text-muted-foreground">Returning</div>
              </div>
            </div>
            
            <div className="text-sm font-medium mb-2">By Country:</div>
            <div className="space-y-2">
              {analytics.guests.byCountry.map((country: { country: string; guests: number }) => (
                <div key={country.country} className="flex justify-between items-center">
                  <span className="text-sm">{country.country}:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${(country.guests / analytics.guests.total) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{country.guests}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Generate Full Report
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Schedule Staff Review
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Guest Feedback Analysis
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Export All Data
          </button>
        </div>
      </div>
    </div>
  )
}

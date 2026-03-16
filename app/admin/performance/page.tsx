"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { PerformanceMonitor } from "@/components/performance-monitor"
import { Activity, Zap, AlertTriangle, TrendingUp, Clock, Server, Database, Wifi, Settings, Download, RefreshCw } from "lucide-react"

export default function AdminPerformancePage() {
  const { user } = useAuth()
  const [timeRange, setTimeRange] = useState("24h")
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [selectedMetric, setSelectedMetric] = useState("overview")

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

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Performance Monitoring</h1>
        <p className="text-muted-foreground">Monitor and optimize system performance</p>
      </div>

      {/* Performance Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="1h">Last Hour</option>
          <option value="6h">Last 6 Hours</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
        
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">Auto Refresh</span>
          </label>
          
          <button className="bg-hotel-gold text-white px-4 py-2 rounded-md hover:bg-hotel-gold/90">
            <RefreshCw className="h-4 w-4" />
            Refresh Data
          </button>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid gap-6 lg:grid-cols-4 mb-8">
        <div className="p-6 border rounded-lg bg-card">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="h-8 w-8 text-blue-600" />
            <span className="text-sm font-medium">CPU Usage</span>
          </div>
          <div className="text-3xl font-bold">45%</div>
          <div className="text-xs text-gray-500">Current</div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <div className="flex items-center gap-2 mb-2">
            <Database className="h-8 w-8 text-green-600" />
            <span className="text-sm font-medium">Memory Usage</span>
          </div>
          <div className="text-3xl font-bold">72%</div>
          <div className="text-xs text-gray-500">Current</div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <div className="flex items-center gap-2 mb-2">
            <Server className="h-8 w-8 text-yellow-600" />
            <span className="text-sm font-medium">Disk Usage</span>
          </div>
          <div className="text-3xl font-bold">68%</div>
          <div className="text-xs text-gray-500">Current</div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="h-8 w-8 text-purple-600" />
            <span className="text-sm font-medium">Network</span>
          </div>
          <div className="text-3xl font-bold">35%</div>
          <div className="text-xs text-gray-500">Current</div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Response Time</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Average:</span>
              <span className="text-2xl font-bold">245ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">95th Percentile:</span>
              <span className="text-2xl font-bold">180ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">99th Percentile:</span>
              <span className="text-2xl font-bold">320ms</span>
            </div>
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">System Health</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Uptime:</span>
              <span className="text-2xl font-bold text-green-600">99.9%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Active Users:</span>
              <span className="text-2xl font-bold">42</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Requests/sec:</span>
              <span className="text-2xl font-bold">65</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Error Rate:</span>
              <span className="text-2xl font-bold text-yellow-600">2.1%</span>
            </div>
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Performance Score</h3>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600">B+</div>
            <div className="text-sm text-gray-500">Excellent Performance</div>
          </div>
        </div>
      </div>

      {/* Optimization Suggestions */}
      <div className="p-6 border rounded-lg bg-card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-hotel-gold" />
          Optimization Suggestions
        </h3>
        <div className="space-y-3">
          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <div>
                <div className="text-sm font-medium">High Memory Usage</div>
                <div className="text-xs text-gray-500">Memory usage at 85% - Consider implementing memory optimization</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                Apply Optimization
              </button>
            </div>
          </div>

          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <div>
                <div className="text-sm font-medium">API Response Time</div>
                <div className="text-xs text-gray-500">Response time improved by 40%</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700">
                View Details
              </button>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Database className="h-4 w-4 text-blue-600" />
              <div>
                <div className="text-sm font-medium">Database Performance</div>
                <div className="text-xs text-gray-500">Add indexes for better query performance</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                Optimize Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Graph */}
      <div className="p-6 border rounded-lg bg-card">
        <h3 className="text-lg font-semibold mb-4">Performance Trends</h3>
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-500">Performance Graph</div>
          <div className="text-sm text-gray-500">Real-time performance monitoring</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          <Download className="h-4 w-4" />
          Export Report
        </button>
        <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          <Settings className="h-4 w-4" />
          Optimization Settings
        </button>
        <button className="flex-1 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
          <RefreshCw className="h-4 w-4" />
          Run Diagnostics
        </button>
      </div>
    </div>

    <PerformanceMonitor />
  )
}

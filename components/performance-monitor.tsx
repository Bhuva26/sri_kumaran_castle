"use client"

import { useState, useEffect } from "react"
import { Activity, Zap, AlertTriangle, TrendingUp, Clock, Server, Database, Wifi } from "lucide-react"

interface PerformanceMetrics {
  cpu: number
  memory: number
  disk: number
  network: number
  responseTime: number
  uptime: number
  activeUsers: number
  requestsPerSecond: number
  errorRate: number
}

export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    cpu: 0,
    memory: 0,
    disk: 0,
    network: 0,
    responseTime: 0,
    uptime: 99.9,
    activeUsers: 0,
    requestsPerSecond: 0,
    errorRate: 0
  })
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      type: "warning",
      message: "High memory usage detected",
      timestamp: new Date().toISOString(),
      acknowledged: false
    }
  ])

  useEffect(() => {
    // Simulate real-time performance monitoring
    const interval = setInterval(() => {
      const newMetrics: PerformanceMetrics = {
        cpu: Math.random() * 100,
        memory: Math.random() * 100,
        disk: Math.random() * 100,
        network: Math.random() * 100,
        responseTime: Math.random() * 1000,
        uptime: 99.9,
        activeUsers: Math.floor(Math.random() * 50) + 10,
        requestsPerSecond: Math.floor(Math.random() * 100) + 20,
        errorRate: Math.random() * 5
      }

      setMetrics(newMetrics)

      // Check for performance alerts
      if (newMetrics.memory > 80) {
        setAlerts(prev => [...prev, {
          id: Date.now().toString(),
          type: "warning",
          message: "High memory usage detected",
          timestamp: new Date().toISOString(),
          acknowledged: false
        }])
      }

      if (newMetrics.cpu > 90) {
        setAlerts(prev => [...prev, {
          id: Date.now().toString(),
          type: "error",
          message: "CPU usage critical",
          timestamp: new Date().toISOString(),
          acknowledged: false
        }])
      }

      if (newMetrics.responseTime > 500) {
        setAlerts(prev => [...prev, {
          id: Date.now().toString(),
          type: "warning",
          message: "Slow response time detected",
          timestamp: new Date().toISOString(),
          acknowledged: false
        }])
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const getPerformanceColor = (value: number, threshold: number) => {
    if (value > threshold) return "text-red-600"
    if (value > threshold * 0.8) return "text-yellow-600"
    return "text-green-600"
  }

  const getPerformanceIcon = (type: string) => {
    switch (type) {
      case "cpu": return <Activity className="h-4 w-4" />
      case "memory": return <Database className="h-4 w-4" />
      case "disk": return <Server className="h-4 w-4" />
      case "network": return <Wifi className="h-4 w-4" />
      case "responseTime": return <Clock className="h-4 w-4" />
      case "uptime": return <TrendingUp className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ))
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsMonitoring(!isMonitoring)}
        className={`p-3 rounded-full shadow-lg transition-all ${
          isMonitoring 
            ? "bg-red-600 text-white" 
            : "bg-green-600 text-white"
        }`}
      >
        {isMonitoring ? (
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            <span>Monitoring</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <span>Performance</span>
          </div>
        )}
      </button>

      {isMonitoring && (
        <div className="bg-white rounded-lg shadow-xl p-6 w-96 mb-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">System Performance</h3>
            <button
              onClick={() => setIsMonitoring(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">CPU</span>
              </div>
              <div className="text-2xl font-bold">
                {metrics.cpu.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Usage</div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Database className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Memory</span>
              </div>
              <div className="text-2xl font-bold">
                {metrics.memory.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Usage</div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Server className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium">Disk</span>
              </div>
              <div className="text-2xl font-bold">
                {metrics.disk.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Usage</div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Wifi className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium">Network</span>
              </div>
              <div className="text-2xl font-bold">
                {metrics.network.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Usage</div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-medium">Response Time</span>
              </div>
              <div className="text-2xl font-bold">
                {metrics.responseTime.toFixed(0)}ms
              </div>
              <div className="text-xs text-gray-500">Average</div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Uptime</span>
              </div>
              <div className="text-2xl font-bold">
                {metrics.uptime.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Last 30 days</div>
            </div>
          </div>

          {/* Performance Graphs */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-4">Performance Trends</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Requests/sec</span>
                <span className="text-sm font-medium">{metrics.requestsPerSecond}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Error Rate</span>
                <span className={`text-sm font-medium ${getPerformanceColor(metrics.errorRate, 2)}`}>
                  {metrics.errorRate.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Users</span>
                <span className="text-sm font-medium">{metrics.activeUsers}</span>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-4">System Alerts</h4>
            <div className="space-y-2">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${
                    alert.type === 'error' ? 'border-red-200 bg-red-50' :
                    alert.type === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                    'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`h-4 w-4 ${
                        alert.type === 'error' ? 'text-red-600' :
                        alert.type === 'warning' ? 'text-yellow-600' :
                        'text-gray-600'
                      }`} />
                      <div>
                        <div className="text-sm font-medium">{alert.message}</div>
                        <div className="text-xs text-gray-500">
                          {new Date(alert.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!alert.acknowledged && (
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                        >
                          Acknowledge
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Optimize Database
            </button>
            <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Clear Cache
            </button>
            <button className="flex-1 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
              Restart Services
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

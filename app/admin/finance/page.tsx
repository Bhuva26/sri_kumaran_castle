"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminFinancePage() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  const [finance] = useState({
    revenue: {
      total: 450000,
      growth: 12.5,
      bySource: {
        rooms: 320000,
        dining: 80000,
        services: 30000,
        other: 20000
      },
      monthly: [
        { month: "Jan", revenue: 38000, expenses: 28000, profit: 10000 },
        { month: "Feb", revenue: 45000, expenses: 32000, profit: 13000 },
        { month: "Mar", revenue: 42000, expenses: 30000, profit: 12000 },
        { month: "Apr", revenue: 48000, expenses: 35000, profit: 13000 },
        { month: "May", revenue: 52000, expenses: 38000, profit: 14000 },
        { month: "Jun", revenue: 49000, expenses: 36000, profit: 13000 }
      ]
    },
    expenses: {
      total: 169000,
      byCategory: {
        salaries: 120000,
        utilities: 15000,
        maintenance: 18000,
        supplies: 8000,
        marketing: 8000
      },
      monthly: [
        { month: "Jan", amount: 28000 },
        { month: "Feb", amount: 32000 },
        { month: "Mar", amount: 30000 },
        { month: "Apr", amount: 35000 },
        { month: "May", amount: 38000 },
        { month: "Jun", amount: 36000 }
      ]
    },
    payroll: {
      total: 125000,
      staff: [
        { id: "1", name: "John Smith", department: "Housekeeping", salary: 25000, overtime: 2000 },
        { id: "2", name: "Jane Doe", department: "Front Desk", salary: 22000, overtime: 1500 },
        { id: "3", name: "Mike Johnson", department: "Maintenance", salary: 28000, overtime: 3000 },
        { id: "4", name: "Sarah Wilson", department: "Restaurant", salary: 20000, overtime: 1000 }
      ]
    }
  })

  const [inventory] = useState([
    {
      id: "1",
      category: "Linen",
      items: [
        { name: "Bed Sheets", currentStock: 500, minStock: 100, unit: "sets", lastRestocked: "2026-02-10" },
        { name: "Towels", currentStock: 800, minStock: 200, unit: "pieces", lastRestocked: "2026-02-08" },
        { name: "Pillow Cases", currentStock: 200, minStock: 50, unit: "sets", lastRestocked: "2026-02-05" }
      ]
    },
    {
      id: "2",
      category: "Food & Beverages",
      items: [
        { name: "Coffee Beans", currentStock: 50, minStock: 20, unit: "kg", lastRestocked: "2026-02-15" },
        { name: "Tea Bags", currentStock: 100, minStock: 30, unit: "boxes", lastRestocked: "2026-02-12" },
        { name: "Sugar", currentStock: 25, minStock: 10, unit: "kg", lastRestocked: "2026-02-18" },
        { name: "Milk", currentStock: 30, minStock: 15, unit: "liters", lastRestocked: "2026-02-14" }
      ]
    },
    {
      id: "3",
      category: "Cleaning Supplies",
      items: [
        { name: "All-Purpose Cleaner", currentStock: 45, minStock: 20, unit: "bottles", lastRestocked: "2026-02-20" },
        { name: "Disinfectant", currentStock: 30, minStock: 10, unit: "bottles", lastRestocked: "2026-02-22" },
        { name: "Trash Bags", currentStock: 200, minStock: 50, unit: "rolls", lastRestocked: "2026-02-25" }
      ]
    },
    {
      id: "4",
      category: "Maintenance",
      items: [
        { name: "Light Bulbs", currentStock: 100, minStock: 30, unit: "pieces", lastRestocked: "2026-02-05" },
        { name: "AC Filters", currentStock: 25, minStock: 10, unit: "pieces", lastRestocked: "2026-02-10" },
        { name: "Plumbing Parts", currentStock: 15, minStock: 5, unit: "sets", lastRestocked: "2026-02-15" }
      ]
    }
  ])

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

  const getStockStatus = (current: number, min: number) => {
    const percentage = (current / min) * 100
    if (percentage <= 25) return { color: "text-red-600", status: "Critical" }
    if (percentage <= 50) return { color: "text-yellow-600", status: "Low" }
    return { color: "text-green-600", status: "Good" }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Finance & Inventory Management</h1>
        <p className="text-muted-foreground">Track revenue, expenses, and inventory levels</p>
      </div>

      {/* Period and Department Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="all">All Departments</option>
          <option value="housekeeping">Housekeeping</option>
          <option value="frontdesk">Front Desk</option>
          <option value="maintenance">Maintenance</option>
          <option value="restaurant">Restaurant</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          Generate Financial Report
        </button>
      </div>

      {/* Financial Overview */}
      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Revenue Overview</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Revenue:</span>
              <span className="text-2xl font-bold text-hotel-gold">₹{finance.revenue.total.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Growth:</span>
              <span className={`font-medium ${getGrowthColor(finance.revenue.growth)}`}>
                {finance.revenue.growth > 0 ? '+' : ''}{finance.revenue.growth}%
              </span>
            </div>
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Revenue by Source:</div>
              <div className="space-y-2">
                {Object.entries(finance.revenue.bySource).map(([source, amount]) => (
                  <div key={source} className="flex justify-between">
                    <span className="text-sm capitalize">{source}:</span>
                    <span className="font-medium">₹{amount.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Expense Analysis</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Expenses:</span>
              <span className="text-2xl font-bold text-red-600">₹{finance.expenses.total.toLocaleString('en-IN')}</span>
            </div>
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Expenses by Category:</div>
              <div className="space-y-2">
                {Object.entries(finance.expenses.byCategory).map(([category, amount]) => (
                  <div key={category} className="flex justify-between">
                    <span className="text-sm capitalize">{category}:</span>
                    <span className="font-medium">₹{amount.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Payroll Management</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Payroll:</span>
              <span className="text-2xl font-bold text-hotel-gold">₹{finance.payroll.total.toLocaleString('en-IN')}</span>
            </div>
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Staff Salaries:</div>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-2 text-left text-sm">Name</th>
                      <th className="p-2 text-left text-sm">Department</th>
                      <th className="p-2 text-left text-sm">Salary</th>
                      <th className="p-2 text-left text-sm">Overtime</th>
                    </tr>
                  </thead>
                  <tbody>
                    {finance.payroll.staff.map((staff) => (
                      <tr key={staff.id} className="border-b">
                        <td className="p-2">{staff.name}</td>
                        <td className="p-2">{staff.department}</td>
                        <td className="p-2">₹{staff.salary.toLocaleString('en-IN')}</td>
                        <td className="p-2">₹{staff.overtime.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Management */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Inventory Management</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {inventory.map((category) => (
            <div key={category.id} className="p-6 border rounded-lg bg-card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{category.category}</h3>
                <button className="text-sm text-hotel-gold hover:underline">
                  Add Item
                </button>
              </div>
              
              <div className="space-y-3">
                {category.items.map((item) => {
                  const stockStatus = getStockStatus(item.currentStock, item.minStock)
                  return (
                    <div key={item.name} className="flex justify-between items-center p-3 border rounded">
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.currentStock} {item.unit} • Min: {item.minStock} {item.unit}
                        </div>
                        <div className="text-xs text-gray-500">
                          Last restocked: {item.lastRestocked}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs ${stockStatus.color}`}>
                          {stockStatus.status}
                        </span>
                        <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                          Restock
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Process Payroll
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Generate Expense Report
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Inventory Alert Settings
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Export Financial Data
          </button>
        </div>
      </div>
    </div>
  )
}

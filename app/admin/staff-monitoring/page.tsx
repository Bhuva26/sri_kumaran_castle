"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminStaffMonitoringPage() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState("today")
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  const [staffPerformance] = useState([
    {
      id: "1",
      name: "John Smith",
      staffId: "STF001",
      department: "Housekeeping",
      position: "Senior Housekeeper",
      attendance: {
        present: 22,
        absent: 2,
        late: 3,
        overtime: 8
      },
      performance: {
        tasksCompleted: 45,
        tasksAssigned: 48,
        efficiency: 94,
        quality: 4.6,
        customerRating: 4.8
      },
      today: {
        checkIn: "08:00",
        checkOut: "17:30",
        status: "present",
        tasksCompleted: 8,
        tasksAssigned: 8
      }
    },
    {
      id: "2",
      name: "Jane Doe",
      staffId: "STF002",
      department: "Front Desk",
      position: "Receptionist",
      attendance: {
        present: 25,
        absent: 1,
        late: 2,
        overtime: 5
      },
      performance: {
        tasksCompleted: 120,
        tasksAssigned: 125,
        efficiency: 96,
        quality: 4.7,
        customerRating: 4.9
      },
      today: {
        checkIn: "08:15",
        checkOut: "17:00",
        status: "present",
        tasksCompleted: 12,
        tasksAssigned: 12
      }
    },
    {
      id: "3",
      name: "Mike Johnson",
      staffId: "STF003",
      department: "Maintenance",
      position: "Maintenance Technician",
      attendance: {
        present: 20,
        absent: 4,
        late: 5,
        overtime: 12
      },
      performance: {
        tasksCompleted: 35,
        tasksAssigned: 40,
        efficiency: 88,
        quality: 4.4,
        customerRating: 4.5
      },
      today: {
        checkIn: "09:00",
        checkOut: "18:00",
        status: "present",
        tasksCompleted: 6,
        tasksAssigned: 7
      }
    }
  ])

  const [departments] = useState([
    { id: "housekeeping", name: "Housekeeping", staff: 8, avgEfficiency: 92 },
    { id: "frontdesk", name: "Front Desk", staff: 5, avgEfficiency: 95 },
    { id: "maintenance", name: "Maintenance", staff: 4, avgEfficiency: 89 },
    { id: "restaurant", name: "Restaurant", staff: 6, avgEfficiency: 90 }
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

  const filteredStaff = staffPerformance.filter(staff => {
    const matchesDepartment = selectedDepartment === "all" || staff.department === selectedDepartment
    return matchesDepartment
  })

  const getPerformanceColor = (score: number) => {
    if (score >= 95) return "text-green-600"
    if (score >= 90) return "text-yellow-600"
    return "text-red-600"
  }

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 95) return "bg-green-100 text-green-800"
    if (efficiency >= 90) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Staff Monitoring</h1>
        <p className="text-muted-foreground">Track staff performance and productivity</p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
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
          Export Report
        </button>
      </div>

      {/* Department Overview */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Department Overview</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept) => (
            <div key={dept.id} className="p-4 border rounded-lg bg-card">
              <h3 className="font-semibold mb-2">{dept.name}</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Staff:</span>
                  <span className="font-medium">{dept.staff}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Avg Efficiency:</span>
                  <span className={`font-medium ${getPerformanceColor(dept.avgEfficiency)}`}>
                    {dept.avgEfficiency}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Performance Table */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Staff Performance</h2>
        <div className="border rounded-lg bg-card">
          <table className="w-full">
            <thead className="border-b">
              <tr className="text-left">
                <th className="p-4">Staff Name</th>
                <th className="p-4">Department</th>
                <th className="p-4">Position</th>
                <th className="p-4">Efficiency</th>
                <th className="p-4">Quality</th>
                <th className="p-4">Customer Rating</th>
                <th className="p-4">Today's Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((staff) => (
                <tr key={staff.id} className="border-b">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{staff.name}</div>
                      <div className="text-sm text-muted-foreground">{staff.staffId}</div>
                    </div>
                  </td>
                  <td className="p-4">{staff.department}</td>
                  <td className="p-4">{staff.position}</td>
                  <td className="p-4">
                    <span className={`font-medium ${getPerformanceColor(staff.performance.efficiency)}`}>
                      {staff.performance.efficiency}%
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{staff.performance.quality}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{staff.performance.customerRating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      <div className={`px-2 py-1 rounded text-xs ${
                        staff.today.status === 'present' ? 'bg-green-100 text-green-800' :
                        staff.today.status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {staff.today.status}
                      </div>
                      <div className="text-muted-foreground">
                        {staff.today.checkIn} - {staff.today.checkOut}
                      </div>
                      <div className="text-muted-foreground">
                        Tasks: {staff.today.tasksCompleted}/{staff.today.tasksAssigned}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => alert(`View details for ${staff.name}`)}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => alert(`Send message to ${staff.name}`)}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Message
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Staff:</span>
              <span className="font-medium">{staffPerformance.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Efficiency:</span>
              <span className="font-medium text-green-600">
                {Math.round(staffPerformance.reduce((acc, staff) => acc + staff.performance.efficiency, 0) / staffPerformance.length)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Quality:</span>
              <span className="font-medium text-yellow-600">
                {(staffPerformance.reduce((acc, staff) => acc + staff.performance.quality, 0) / staffPerformance.length).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Present Today:</span>
              <span className="font-medium text-blue-600">
                {staffPerformance.filter(s => s.today.status === 'present').length}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full bg-hotel-gold text-white px-4 py-2 rounded-md hover:bg-hotel-gold/90">
              Generate Performance Report
            </button>
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Schedule Performance Review
            </button>
            <button className="w-full bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700">
              Send Announcement
            </button>
            <button className="w-full bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700">
              Export Staff Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

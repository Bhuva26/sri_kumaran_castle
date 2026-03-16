"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function StaffAttendancePage() {
  const { user } = useAuth()
  const [attendance, setAttendance] = useState([
    {
      id: "1",
      staffName: "John Smith",
      staffId: "STF001",
      department: "Housekeeping",
      shift: "Morning",
      checkIn: "08:00",
      checkOut: "",
      status: "present",
      date: "2026-02-19",
      overtime: 0,
      notes: "On time"
    },
    {
      id: "2",
      staffName: "Jane Doe",
      staffId: "STF002", 
      department: "Front Desk",
      shift: "Morning",
      checkIn: "08:15",
      checkOut: "",
      status: "present",
      date: "2026-02-19",
      overtime: 0,
      notes: "15 minutes late"
    },
    {
      id: "3",
      staffName: "Mike Johnson",
      staffId: "STF003",
      department: "Maintenance",
      shift: "Evening",
      checkIn: "",
      checkOut: "",
      status: "absent",
      date: "2026-02-19",
      overtime: 0,
      notes: "On leave"
    }
  ])

  const [shifts, setShifts] = useState([
    {
      id: "1",
      name: "Morning Shift",
      startTime: "08:00",
      endTime: "16:00",
      department: "All",
      activeStaff: 12,
      totalStaff: 15
    },
    {
      id: "2", 
      name: "Evening Shift",
      startTime: "16:00",
      endTime: "00:00",
      department: "All",
      activeStaff: 8,
      totalStaff: 10
    },
    {
      id: "3",
      name: "Night Shift",
      startTime: "00:00",
      endTime: "08:00", 
      department: "Security",
      activeStaff: 4,
      totalStaff: 4
    }
  ])

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [filter, setFilter] = useState("all")

  if (!user || (user.role !== 'staff' && user.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="text-muted-foreground">Staff access required</p>
        </div>
      </div>
    )
  }

  const markAttendance = (staffId: string, action: string) => {
    const currentTime = new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })

    const updatedAttendance = attendance.map(record => {
      if (record.staffId === staffId) {
        if (action === 'checkin') {
          return { 
            ...record, 
            checkIn: currentTime, 
            status: 'present',
            notes: `Checked in at ${currentTime}`
          }
        } else if (action === 'checkout') {
          return { 
            ...record, 
            checkOut: currentTime,
            notes: `Checked out at ${currentTime}`
          }
        }
      }
      return record
    })
    setAttendance(updatedAttendance)
  }

  const filteredAttendance = attendance.filter(record => {
    const matchesFilter = filter === "all" || record.status === filter
    const matchesDate = record.date === selectedDate
    return matchesFilter && matchesDate
  })

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Attendance & Shift Management</h1>
        <p className="text-muted-foreground">Track staff attendance and manage shift schedules</p>
      </div>

      {/* Date and Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="all">All Staff</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
          <option value="late">Late</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          Generate Report
        </button>
      </div>

      {/* Attendance Statistics */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Total Staff</h3>
          <p className="text-2xl font-bold text-foreground">{attendance.length}</p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Present</h3>
          <p className="text-2xl font-bold text-green-600">
            {attendance.filter(a => a.status === 'present').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Absent</h3>
          <p className="text-2xl font-bold text-red-600">
            {attendance.filter(a => a.status === 'absent').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Late</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {attendance.filter(a => a.notes.includes('late')).length}
          </p>
        </div>
      </div>

      {/* Shift Overview */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Shift Overview</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {shifts.map((shift) => (
            <div key={shift.id} className="border rounded-lg p-6 bg-card">
              <h3 className="text-lg font-semibold mb-2">{shift.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span>{shift.startTime} - {shift.endTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Staff:</span>
                  <span>{shift.activeStaff}/{shift.totalStaff}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coverage:</span>
                  <span className={`font-medium ${
                    shift.activeStaff === shift.totalStaff ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {Math.round((shift.activeStaff / shift.totalStaff) * 100)}%
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-hotel-gold h-2 rounded-full"
                    style={{ width: `${(shift.activeStaff / shift.totalStaff) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance Records */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Attendance Records</h2>
        <div className="border rounded-lg bg-card">
          <table className="w-full">
            <thead className="border-b">
              <tr className="text-left">
                <th className="p-4">Staff Name</th>
                <th className="p-4">Department</th>
                <th className="p-4">Shift</th>
                <th className="p-4">Check In</th>
                <th className="p-4">Check Out</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.map((record) => (
                <tr key={record.id} className="border-b">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{record.staffName}</div>
                      <div className="text-sm text-muted-foreground">{record.staffId}</div>
                    </div>
                  </td>
                  <td className="p-4">{record.department}</td>
                  <td className="p-4">{record.shift}</td>
                  <td className="p-4">{record.checkIn || '-'}</td>
                  <td className="p-4">{record.checkOut || '-'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      record.status === 'present' ? 'bg-green-100 text-green-800' :
                      record.status === 'absent' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      {!record.checkIn && (
                        <button
                          onClick={() => markAttendance(record.staffId, 'checkin')}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Check In
                        </button>
                      )}
                      {record.checkIn && !record.checkOut && (
                        <button
                          onClick={() => markAttendance(record.staffId, 'checkout')}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Check Out
                        </button>
                      )}
                      <button
                        onClick={() => alert(`View details for ${record.staffName}`)}
                        className="bg-gray-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Request Leave
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            View Schedule
          </button>
          <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
            Overtime Request
          </button>
        </div>
      </div>
    </div>
  )
}

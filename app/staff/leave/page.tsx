"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function StaffLeavePage() {
  const { user } = useAuth()
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: "1",
      staffName: "John Smith",
      staffId: "STF001",
      department: "Housekeeping",
      leaveType: "sick",
      startDate: "2026-02-20",
      endDate: "2026-02-21",
      days: 2,
      reason: "Medical appointment",
      status: "pending",
      appliedOn: "2026-02-19",
      approvedBy: "",
      comments: ""
    },
    {
      id: "2",
      staffName: "Jane Doe",
      staffId: "STF002",
      department: "Front Desk",
      leaveType: "annual",
      startDate: "2026-02-25",
      endDate: "2026-02-28",
      days: 4,
      reason: "Family vacation",
      status: "approved",
      appliedOn: "2026-02-15",
      approvedBy: "Manager",
      comments: "Approved - Coverage arranged"
    },
    {
      id: "3",
      staffName: "Mike Johnson",
      staffId: "STF003",
      department: "Maintenance",
      leaveType: "personal",
      startDate: "2026-02-22",
      endDate: "2026-02-23",
      days: 2,
      reason: "Personal work",
      status: "rejected",
      appliedOn: "2026-02-18",
      approvedBy: "Manager",
      comments: "Insufficient notice period"
    }
  ])

  const [showNewRequest, setShowNewRequest] = useState(false)
  const [filter, setFilter] = useState("all")
  const [newRequest, setNewRequest] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: ""
  })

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

  const calculateDays = (start: string, end: string) => {
    const startDate = new Date(start)
    const endDate = new Date(end)
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays + 1
  }

  const submitLeaveRequest = () => {
    if (!newRequest.leaveType || !newRequest.startDate || !newRequest.endDate || !newRequest.reason) {
      alert("Please fill all fields")
      return
    }

    const request = {
      id: Date.now().toString(),
      staffName: user?.name || "Current User",
      staffId: user?.id || "STF000",
      department: "Staff",
      leaveType: newRequest.leaveType,
      startDate: newRequest.startDate,
      endDate: newRequest.endDate,
      days: calculateDays(newRequest.startDate, newRequest.endDate),
      reason: newRequest.reason,
      status: "pending",
      appliedOn: new Date().toISOString().split('T')[0],
      approvedBy: "",
      comments: ""
    }

    setLeaveRequests([...leaveRequests, request])
    setNewRequest({ leaveType: "", startDate: "", endDate: "", reason: "" })
    setShowNewRequest(false)
    alert("Leave request submitted successfully!")
  }

  const filteredRequests = leaveRequests.filter(request => {
    const matchesFilter = filter === "all" || request.status === filter
    return matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Leave Management</h1>
        <p className="text-muted-foreground">Request and track leave applications</p>
      </div>

      {/* New Leave Request Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowNewRequest(!showNewRequest)}
          className="bg-hotel-gold text-white px-6 py-3 rounded-md hover:bg-hotel-gold/90"
        >
          {showNewRequest ? 'Cancel Request' : 'New Leave Request'}
        </button>
      </div>

      {/* New Leave Request Form */}
      {showNewRequest && (
        <div className="mb-8 p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Submit Leave Request</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Leave Type</label>
              <select
                value={newRequest.leaveType}
                onChange={(e) => setNewRequest({...newRequest, leaveType: e.target.value})}
                className="w-full border rounded-md px-3 py-2 bg-background"
              >
                <option value="">Select type</option>
                <option value="sick">Sick Leave</option>
                <option value="annual">Annual Leave</option>
                <option value="personal">Personal Leave</option>
                <option value="emergency">Emergency Leave</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Number of Days</label>
              <input
                type="text"
                value={newRequest.startDate && newRequest.endDate ? 
                  calculateDays(newRequest.startDate, newRequest.endDate) : ''}
                readOnly
                className="w-full border rounded-md px-3 py-2 bg-background"
                placeholder="Auto-calculated"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Start Date</label>
              <input
                type="date"
                value={newRequest.startDate}
                onChange={(e) => setNewRequest({...newRequest, startDate: e.target.value})}
                className="w-full border rounded-md px-3 py-2 bg-background"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">End Date</label>
              <input
                type="date"
                value={newRequest.endDate}
                onChange={(e) => setNewRequest({...newRequest, endDate: e.target.value})}
                className="w-full border rounded-md px-3 py-2 bg-background"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Reason</label>
            <textarea
              value={newRequest.reason}
              onChange={(e) => setNewRequest({...newRequest, reason: e.target.value})}
              className="w-full border rounded-md px-3 py-2 bg-background"
              rows={3}
              placeholder="Enter reason for leave..."
            />
          </div>
          <div className="mt-4 flex gap-2">
            <button
              onClick={submitLeaveRequest}
              className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90"
            >
              Submit Request
            </button>
            <button
              onClick={() => setShowNewRequest(false)}
              className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="mb-6 flex gap-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="all">All Requests</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Leave Statistics */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Total Requests</h3>
          <p className="text-2xl font-bold text-foreground">{leaveRequests.length}</p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Pending</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {leaveRequests.filter(r => r.status === 'pending').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Approved</h3>
          <p className="text-2xl font-bold text-green-600">
            {leaveRequests.filter(r => r.status === 'approved').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Rejected</h3>
          <p className="text-2xl font-bold text-red-600">
            {leaveRequests.filter(r => r.status === 'rejected').length}
          </p>
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="border rounded-lg bg-card">
        <table className="w-full">
          <thead className="border-b">
            <tr className="text-left">
              <th className="p-4">Staff Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Dates</th>
              <th className="p-4">Days</th>
              <th className="p-4">Reason</th>
              <th className="p-4">Status</th>
              <th className="p-4">Applied On</th>
              <th className="p-4">Comments</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map((request) => (
              <tr key={request.id} className="border-b">
                <td className="p-4">
                  <div>
                    <div className="font-medium">{request.staffName}</div>
                    <div className="text-sm text-muted-foreground">{request.staffId}</div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="capitalize">{request.leaveType}</span>
                </td>
                <td className="p-4">
                  <div className="text-sm">
                    {request.startDate} → {request.endDate}
                  </div>
                </td>
                <td className="p-4">{request.days}</td>
                <td className="p-4">
                  <div className="max-w-xs truncate" title={request.reason}>
                    {request.reason}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </td>
                <td className="p-4">{request.appliedOn}</td>
                <td className="p-4">
                  <div className="text-sm">
                    {request.approvedBy && (
                      <div>By: {request.approvedBy}</div>
                    )}
                    {request.comments && (
                      <div className="text-muted-foreground">{request.comments}</div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No leave requests found</p>
        </div>
      )}
    </div>
  )
}

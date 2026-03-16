"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function StaffTasksPage() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([
    {
      id: "1",
      roomNumber: "101",
      roomType: "Standard Room",
      taskType: "cleaning",
      status: "pending",
      priority: "high",
      assignedBy: "Housekeeping Manager",
      assignedAt: "2026-02-19 08:00",
      dueBy: "2026-02-19 10:00",
      description: "Clean and prepare room for new guest check-in",
      guestName: "John Doe",
      checkInTime: "14:00"
    },
    {
      id: "2",
      roomNumber: "205",
      roomType: "Deluxe Room", 
      taskType: "maintenance",
      status: "in-progress",
      priority: "medium",
      assignedBy: "Maintenance Manager",
      assignedAt: "2026-02-19 09:00",
      dueBy: "2026-02-19 12:00",
      description: "Fix air conditioning unit",
      guestName: "Jane Smith",
      checkInTime: "16:00"
    },
    {
      id: "3",
      roomNumber: "301",
      roomType: "Family Suite",
      taskType: "cleaning",
      status: "completed",
      priority: "low",
      assignedBy: "Housekeeping Manager",
      assignedAt: "2026-02-19 07:00",
      dueBy: "2026-02-19 09:00",
      completedAt: "2026-02-19 08:45",
      description: "Deep cleaning after guest checkout",
      guestName: "Previous Guest",
      checkInTime: "N/A"
    }
  ])

  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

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

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === "all" || task.status === filter
    const matchesSearch = task.roomNumber.includes(searchTerm) || 
                        task.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const updateTaskStatus = (taskId: string, newStatus: string) => {
    const updatedTasks = tasks.map(task => 
      task.id === taskId ? { 
        ...task, 
        status: newStatus,
        completedAt: newStatus === 'completed' ? new Date().toLocaleString() : undefined
      } : task
    )
    setTasks(updatedTasks)
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Task Management</h1>
        <p className="text-muted-foreground">Manage your assigned room tasks and maintenance requests</p>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background flex-1"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          Refresh Tasks
        </button>
      </div>

      {/* Task Statistics */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Total Tasks</h3>
          <p className="text-2xl font-bold text-foreground">{tasks.length}</p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Pending</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {tasks.filter(t => t.status === 'pending').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">In Progress</h3>
          <p className="text-2xl font-bold text-blue-600">
            {tasks.filter(t => t.status === 'in-progress').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Completed</h3>
          <p className="text-2xl font-bold text-green-600">
            {tasks.filter(t => t.status === 'completed').length}
          </p>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div key={task.id} className="border rounded-lg p-6 bg-card">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold">Room {task.roomNumber}</h3>
                  <span className="text-sm text-muted-foreground">({task.roomType})</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {task.priority} priority
                  </span>
                </div>
                <p className="text-muted-foreground mb-2">{task.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Task:</span>
                    <span className="text-muted-foreground ml-1">{task.taskType}</span>
                  </div>
                  <div>
                    <span className="font-medium">Guest:</span>
                    <span className="text-muted-foreground ml-1">{task.guestName}</span>
                  </div>
                  <div>
                    <span className="font-medium">Check-in:</span>
                    <span className="text-muted-foreground ml-1">{task.checkInTime}</span>
                  </div>
                  <div>
                    <span className="font-medium">Due by:</span>
                    <span className="text-muted-foreground ml-1">{task.dueBy}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className={`px-3 py-1 rounded text-sm ${
                  task.status === 'completed' ? 'bg-green-100 text-green-800' :
                  task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {task.status.replace('-', ' ')}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4">
              {task.status === 'pending' && (
                <button
                  onClick={() => updateTaskStatus(task.id, 'in-progress')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Start Task
                </button>
              )}
              {task.status === 'in-progress' && (
                <button
                  onClick={() => updateTaskStatus(task.id, 'completed')}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  Complete Task
                </button>
              )}
              {task.status === 'completed' && (
                <div className="text-sm text-green-600 font-medium">
                  ✓ Completed at {task.completedAt}
                </div>
              )}
              <button
                onClick={() => alert(`Report issue for Room ${task.roomNumber}`)}
                className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700"
              >
                Report Issue
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No tasks found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

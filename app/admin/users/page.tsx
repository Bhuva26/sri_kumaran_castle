"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminUsersPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user",
      isVerified: true,
      joinDate: "2026-01-15",
      bookings: 3
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com", 
      role: "staff",
      isVerified: true,
      joinDate: "2026-01-20",
      bookings: 0
    },
    {
      id: "3",
      name: "Bob Johnson",
      email: "bob@example.com",
      role: "user",
      isVerified: false,
      joinDate: "2026-02-01",
      bookings: 1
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

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Manage Users</h1>
        <p className="text-muted-foreground">View and manage all system users</p>
      </div>

      <div className="mb-6 flex gap-4">
        <input 
          type="text" 
          placeholder="Search users..."
          className="border rounded-md px-4 py-2 bg-background flex-1"
        />
        <select className="border rounded-md px-4 py-2 bg-background">
          <option value="all">All Roles</option>
          <option value="user">Users</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          + Add User
        </button>
      </div>

      <div className="border rounded-lg bg-card">
        <table className="w-full">
          <thead className="border-b">
            <tr className="text-left">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Verified</th>
              <th className="p-4">Bookings</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((userItem) => (
              <tr key={userItem.id} className="border-b">
                <td className="p-4">
                  <div>
                    <div className="font-semibold">{userItem.name}</div>
                    <div className="text-sm text-muted-foreground">Joined {userItem.joinDate}</div>
                  </div>
                </td>
                <td className="p-4">{userItem.email}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    userItem.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                    userItem.role === 'staff' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {userItem.role}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    userItem.isVerified ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {userItem.isVerified ? 'Verified' : 'Not Verified'}
                  </span>
                </td>
                <td className="p-4">{userItem.bookings}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        const updatedUsers = users.map(u => 
                          u.id === userItem.id ? { ...u, isVerified: !u.isVerified } : u
                        )
                        setUsers(updatedUsers)
                      }}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      {userItem.isVerified ? 'Unverify' : 'Verify'}
                    </button>
                    <button 
                      onClick={() => {
                        if (confirm(`Delete user ${userItem.name}?`)) {
                          setUsers(users.filter(u => u.id !== userItem.id))
                        }
                      }}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Menu, X, Home, Calendar, User, Bell, ChevronRight, Smartphone } from "lucide-react"

interface MobileLayoutProps {
  children: React.ReactNode
}

export function MobileLayout({ children }: MobileLayoutProps) {
  const { user } = useAuth()
  const [isMobile, setIsMobile] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (!isMobile) {
    return <>{children}</>
  }

  const mobileNavItems = [
    { id: "home", label: "Home", icon: Home, href: "/" },
    { id: "rooms", label: "Rooms", icon: Home, href: "/rooms" },
    { id: "booking", label: "Booking", icon: Calendar, href: "/booking" },
    { id: "dashboard", label: "Dashboard", icon: User, href: "/dashboard" },
    { id: "services", label: "Services", icon: Bell, href: "/contact" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-hotel-gold rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SK</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Sri Kumaran</h1>
              <p className="text-sm text-gray-600">Castle Inn</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {user && (
              <button
                onClick={() => window.location.href = "/dashboard"}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <User className="h-5 w-5" />
              </button>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="bg-white h-full w-80 shadow-xl">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Menu</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-md hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <nav className="p-4">
              <div className="space-y-2">
                {mobileNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      window.location.href = item.href
                      setIsMenuOpen(false)
                    }}
                    className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  </button>
                ))}
              </div>
              
              {user && (
                <div className="mt-6 pt-6 border-t">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-gray-600">{user.email}</div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      // Handle logout
                      localStorage.removeItem('token')
                      window.location.href = '/login'
                    }}
                    className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Content */}
      <main className="pb-20">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex justify-around p-2">
          {mobileNavItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => window.location.href = item.href}
              className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
          <button
            onClick={() => window.location.href = "/mobile"}
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Smartphone className="h-5 w-5" />
            <span className="text-xs">Mobile</span>
          </button>
        </div>
      </div>
    </div>
  )
}

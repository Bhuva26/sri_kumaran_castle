"use client"

import { useState, useEffect } from 'react'
import { apiClient, Room } from '@/lib/api-client'

export function useRooms(params?: {
  page?: number
  limit?: number
  type?: string
  minPrice?: number
  maxPrice?: number
  amenities?: string[]
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}) {
  const [rooms, setRooms] = useState<Room[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  })

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setIsLoading(true)
        setError(null)
        
        const response = await apiClient.getRooms(params)
        
        setRooms((response as any).data.rooms)
        setPagination((response as any).data.pagination)
      } catch (err: any) {
        setError(err.message || 'Failed to fetch rooms')
      } finally {
        setIsLoading(false)
      }
    }

    fetchRooms()
  }, [JSON.stringify(params)])

  return {
    rooms,
    isLoading,
    error,
    pagination,
    refetch: () => {
      const fetchRooms = async () => {
        try {
          setIsLoading(true)
          setError(null)
          
          const response = await apiClient.getRooms(params)
          
          setRooms((response as any).data.rooms)
          setPagination((response as any).data.pagination)
        } catch (err: any) {
          setError(err.message || 'Failed to fetch rooms')
        } finally {
          setIsLoading(false)
        }
      }
      fetchRooms()
    }
  }
}

export function useFeaturedRooms() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFeaturedRooms = async () => {
      try {
        setIsLoading(true)
        setError(null)
        
        const response = await apiClient.getFeaturedRooms()
        setRooms((response as any).data.rooms)
      } catch (err: any) {
        setError(err.message || 'Failed to fetch featured rooms')
      } finally {
        setIsLoading(false)
      }
    }

    fetchFeaturedRooms()
  }, [])

  return {
    rooms,
    isLoading,
    error,
  }
}

export function useRoom(id: string) {
  const [room, setRoom] = useState<Room | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    const fetchRoom = async () => {
      try {
        setIsLoading(true)
        setError(null)
        
        const response = await apiClient.getRoom(id)
        setRoom((response as any).data.room)
      } catch (err: any) {
        setError(err.message || 'Failed to fetch room')
      } finally {
        setIsLoading(false)
      }
    }

    fetchRoom()
  }, [id])

  return {
    room,
    isLoading,
    error,
  }
}

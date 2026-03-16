"use client"

import { useState } from 'react'
import { apiClient } from '@/lib/api-client'

export function useContactForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const sendContactForm = async (formData: {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
    type?: string
  }) => {
    try {
      setIsLoading(true)
      setError(null)
      setSuccess(false)

      await apiClient.sendContactForm(formData)
      
      setSuccess(true)
      
      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000)
      
    } catch (err: any) {
      setError(err.message || 'Failed to send message')
      
      // Reset error message after 5 seconds
      setTimeout(() => setError(null), 5000)
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setError(null)
    setSuccess(false)
  }

  return {
    sendContactForm,
    isLoading,
    error,
    success,
    resetForm,
  }
}

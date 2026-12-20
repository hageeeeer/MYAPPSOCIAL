import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {

  const token = localStorage.getItem('userToken') ? children : <Navigate to={'/'} />

  return token

}

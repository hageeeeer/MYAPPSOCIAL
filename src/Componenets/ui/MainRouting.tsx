import React from 'react'
import { Navigate } from 'react-router-dom'

export default function MainRouting({ children }: { children: React.ReactNode }) {

  const token = !localStorage.getItem('userToken') ? children : <Navigate to={'/feed'} />

  return token

}

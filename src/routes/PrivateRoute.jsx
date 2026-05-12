import React from 'react'
import { local } from '../utils/Auth'
import { Navigate } from 'react-router-dom'

function PrivateRoute({children}) {
  return local() ? children : <Navigate to="/login"/>
}

export default PrivateRoute
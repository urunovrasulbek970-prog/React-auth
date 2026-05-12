import { useState, } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Regester from './pages/Regester'
import Home from './pages/Home'
import PrivateRoute from './routes/PrivateRoute'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Regester />} />
          <Route path='/' element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

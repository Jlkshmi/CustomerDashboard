import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardPage from '../Pages/DashboardPage'

function UserRouter() {
  return (
    <>
        <Routes>
            <Route path='/' element={<DashboardPage/>}/>
        </Routes>
    </>
  )
}

export default UserRouter
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Admin } from '../pages/Admin'
import { RemoveItems } from '../pages/RemoveItems'
import { RemainingItems } from '../pages/RemainingItems'
import { AddnewItems } from '../pages/AddnewItems'
import { Navbar } from '../components/Navbar'

export const Routing = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path='/' element={<Admin />} />
                <Route path='/removed-items' element={<RemoveItems />} />
                <Route path='/remaining-items' element={<RemainingItems />} />
                <Route path='/add-items' element={<AddnewItems />} />
            </Routes>
        </>
    )
}

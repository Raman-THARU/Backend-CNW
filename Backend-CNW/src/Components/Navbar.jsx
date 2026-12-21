import React from 'react'
import { NavLink } from 'react-router-dom';

function Navbar() {
return (
    <nav className='flex justify-between items-center bg-[#252525] text-white px-6 py-5'>

        <h1 className='text-2xl font-bold'>
            Design Studio
        </h1>

        <div className='flex gap-6'>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </div>
    </nav>
)
}

export default Navbar;
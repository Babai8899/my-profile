import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><Link to={'/education'}>Education</Link></li>
                        <li><Link to={'/employeement'}>Employeement</Link></li>
                        <li><Link to={'/project'}>Project</Link></li>
                        <li><Link to={'/skills'}>Skills</Link></li>
                        <li><Link to={'/awards'}>Awards</Link></li>
                    </ul>
                </div>
                <a href='/' className="btn btn-ghost text-2xl text-gray-900">Indranil Dhara</a>
            </div>
            <div className="navbar-end hidden lg:flex">
                <ul className="flex gap-10 px-1 text-lg h-8">
                    <li className='hover:border-b-2 transition-all ease-in-out duration-100'><Link  to={'/education'}>Education</Link></li>
                    <li className='hover:border-b-2 transition-all ease-in-out duration-100'><Link  to={'/employeement'}>Employeement</Link></li>
                    <li className='hover:border-b-2 transition-all ease-in-out duration-100'><Link  to={'/projects'}>Project</Link></li>
                    <li className='hover:border-b-2 transition-all ease-in-out duration-100'><Link  to={'/skills'}>Skills</Link></li>
                    <li className='hover:border-b-2 transition-all ease-in-out duration-100'><Link  to={'/awards'}>Awards</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default Navbar

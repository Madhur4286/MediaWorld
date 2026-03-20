import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className="py-5 px-10 bg-(--c2) flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Media World</h2>
            <div className="px-8 text-lg flex gap-10">
                <Link to='/' >Search</Link>
                <Link to='/collection'>Collection</Link>
            </div>
        </div>
    )
}

export default Navbar

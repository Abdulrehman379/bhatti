import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='bg-blue-400 text-white p-4 flex justify-center gap-4'>
        <Link href="/">Home Page</Link>
        <Link href="/about">About Page</Link>
        <Link href="/contact">Contact Page</Link>
    </div>
  )
}

export default Navbar
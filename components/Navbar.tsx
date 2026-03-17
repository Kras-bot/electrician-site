import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-center gap-auto items-center h-15 bg-card
    text-background text-nowrap font-inter font-extralight'>

      {/* Logo */}
      <div className='text-primary font-black font-ruso ml-5'>
        E & E 
      </div>
      {/* Text Links */}
      <div className='flex gap-30 justify-center items-center bg-card h-full w-full'>
        <a href="/">HOME</a>
        <a href="/electrical-services">SERVICES</a>
        <a href="/about-us">ABOUT US</a>
        <a href="/contact-us">CONTACT</a>
      </div>

    </nav>
  )
}

export default Navbar
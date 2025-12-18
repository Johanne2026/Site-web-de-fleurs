import React from 'react'
import { Link } from 'react-scroll'

const Navbar = () => {
  return (
    <div className='fixed w-full z-10 text-white bg-pink-600'>
      <div className='flex flex-row justify-between p-5 md:px-32'>
        <div className='flex flex-row items-center cursor-pointer'>
          <h1 className='text-4xl font-semibold'>Floral</h1>
        </div>

        <nav className='hidden lg:flex flex-row items-center text-lg font-medium gap-8'>
          <Link to="home" smooth={true} duration={500} className='hover:text-[#FFC000] transition-all cursor-pointer'>Accueil</Link>
          <Link to="a-propos" smooth={true} duration={500} className='hover:text-[#FFC000] transition-all cursor-pointer'>A propos</Link>
          <Link to="catalogue" smooth={true} duration={500} className='hover:text-[#FFC000] transition-all cursor-pointer'>Catalogue</Link>
          <Link to="service" smooth={true} duration={500} className='hover:text-[#FFC000] transition-all cursor-pointer'>Nos services</Link>
          <Link to="temoignages" smooth={true} duration={500} className='hover:text-[#FFC000] transition-all cursor-pointer'>Témoignages</Link>
          <Link to="contact" smooth={true} duration={500} className='hover:text-[#FFC000] transition-all cursor-pointer'>Contact</Link>
      </nav>
      </div>
    </div>
  )
}

export default Navbar

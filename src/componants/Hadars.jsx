import React from 'react'
import Navbar from './Navbar';
import bbb from "./../imgas/New folder/islamee.jpg"
import "@fortawesome/fontawesome-free/css/all.min.css"
const Hadars = () => {
  return (
    <header className='fixed top-0
     left-0 w-full h-20 flex items-center z-40 
     bg-gradint-to-b from-zinc-900 to-zinc-900/0'>
      <div className=' w-full mx-auto 
      px-4 flex justify-between items-center md:px-6  '>
        <h1>
          <a href="#home" className='logo'>
          <img src={bbb} width={40} height={40} alt="islam magdy" className=' rounded-2xl' />
          </a>
        </h1>
    <div className="dropdown md:hidden">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7 6h4M4" /> </svg>
      </div>
      <ul tabIndex="-1"className=" menu menu-sm dropdown-content bg-black rounded-box z-1  w-52 p-2 shadow">
        <li className=' active:bg-amber-200 rounded-2xl'><a href='#home'>Home</a></li>
        <li className=' active:bg-amber-200 rounded-2xl'><a href='#about'>Apout</a></li>
        <li className=' active:bg-amber-200 rounded-2xl'><a href='#work'>Work</a></li>
        <li className=' active:bg-amber-200 rounded-2xl'><a href='#reviews'>Reviews</a></li>
        <li className=' active:bg-amber-200 rounded-2xl'><a href='#contact'>Contact My</a></li>
     </ul>
    </div>
      <ul className=" hidden md:flex md:bg-zinc-700 rounded-2xl ">
        <li className='p-5 active:bg-amber-200 rounded-2xl'><a href='#home'>Home</a></li>
        <li className='p-5 active:bg-amber-200 rounded-2xl'><a href='#about'>Apout</a></li>
        <li className='p-5 active:bg-amber-200 rounded-2xl'><a href='#work'>Work</a></li>
        <li className='p-5 active:bg-amber-200 rounded-2xl'><a href='#reviews'>Reviews</a></li>
        
      </ul>
        <a href="#contact" className='btn border-t-orange-200 hidden md:block '><h4 className='pt-2'>Contact My</h4></a>
    </div>
        
    </header>
  )
}

export default Hadars
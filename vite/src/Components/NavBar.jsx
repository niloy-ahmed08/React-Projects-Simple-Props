import React from 'react'
import logo from '../assets/react.svg'
import Btn from './Btn'

function NavBar() {
  return (
    <>
      
      <nav className='bg-black text-white py-5 '>
        <div className="container">
          <div className='flex justify-between items-center'>
        <div>
          <img src={logo} alt="" />
        </div>
        <ul className='flex  gap-20 text-white'>
          <li><a href="#">Home</a></li>
           <li><a href="#">About</a></li>
            <li><a href="#">Service</a></li>
             <li><a href="#">Blog</a></li>
        </ul>
        <Btn 
      children='React'
        />
        </div>
        </div>
      </nav>

    </>
  )
}

export default NavBar

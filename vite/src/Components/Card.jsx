
import React from 'react'
import Btn from './Btn'

const Card = ({imgsrc,tittle,description,btntext}) => {
  return (
    
      <div className='w-75 p-5'>
        <img src={imgsrc} alt="" />
        <h2 className='text-black'>{tittle}</h2>
        <p className='font-bold mb-3'>{description}</p>
        <Btn
        btntext='hello'
        />
    </div>
    
  )
}

export default Card

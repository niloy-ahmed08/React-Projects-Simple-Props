import React from 'react'
import Card from './Card'
import imgsrc from '../assets/react.svg'
import images2 from '../assets/cards.png'
import images3 from '../assets/Banner.jpg'
import Btn from './Btn'


const ServicesPart = () => {
  return (
    <div className=' py-25 border rounded-lg'>
        <div className="container">
            <div className='flex justify-between'>
            <Card
            imgsrc={images2}
            tittle='React'
            description='learn with as React'
            btntext='onclick'
            />
                 <Card
                 imgsrc={images2}
                 tittle='javascript'
                 description='we are learning js'
                 btntext='onmore'
                 />
                  <Card
                  imgsrc={images3}
                  tittle='tawlinds'
                  description='learn with tawlinds hghag;klasj jhagklh;ashj jgaklashs;laj '
                  btntext="hello"
                  />
                  </div>
             
                  <Btn className="mt-8 bg-black! text-white! ">Onclick</Btn>
        </div>
    </div>
  )
}

export default ServicesPart

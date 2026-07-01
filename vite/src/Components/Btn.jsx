import React from 'react'

const Btn = ({children,className})=> {
  return (
    <div className={`py-2 px-5 bg-blue-300 rounded-lg ${className}`}>
      {children}
    </div>
  )
}

export default Btn

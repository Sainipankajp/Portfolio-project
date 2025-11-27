import React from 'react'
import Leftdata from './Leftdata'
import Rightdata from './Rightdata'

const Section2Data = () => {
  return (
    <div className='px-10 py-18 h-[90vh]  gap-10 items-center flex justify-between'>
     <Leftdata />
      <div className='h-full flex justify-center items-center px-5'>
        <div className='border-l-4 border-black h-4/4'></div>
      </div>
      <Rightdata />



    </div>
  ) 
}

export default Section2Data
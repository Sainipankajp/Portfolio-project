import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = () => {
  return ( 
   
    <div className='px-10 py-18 h-[90vh]  gap-10 items-center flex justify-between'>
             <Leftcontent />
             <Rightcontent />
        </div>   
    
  )
}

export default Page1content

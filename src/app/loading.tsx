import React from 'react'
import { Circles } from 'react-loader-spinner'

export default function 
 () {
  return (
    <div className='bg-gray-400 flex items-center justify-center h-screen'>

        <Circles
height="80"
width="80"
color="#4fa94d"
ariaLabel="circles-loading"
wrapperStyle={{}}
wrapperClass=""
visible={true}
/>
         
    </div>
  )
}

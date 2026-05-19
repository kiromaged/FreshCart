import { getAllCategories } from '@/services/Categories.service'
import Link from 'next/link'
import React from 'react'


export default async function CategorySection() {

const categories = await getAllCategories();

  return (
    <div className='mx-9'>
        <div className='flex justify-between'>
            <h2 className='text-2xl'>shop by category</h2>
            <Link className='text-2xl text-emerald-500' href={"/categories"}>view all getgory</Link>
        </div>

        <div className='grid grid-cols-2 md:grid grid-cols-6 flex gap-3'>
           {categories?.map(item=> <div key={item._id}> 
            <img className='w-20 h-20 rounded-full m-auto p-3 shadow-xl' src={item.image} alt={item.name} />
            <h3 className='text-center'>{item.name}</h3>
            
            </div>)}
        </div>


    </div>
  )
}

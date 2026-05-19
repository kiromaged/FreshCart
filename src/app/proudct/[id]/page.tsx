import { getProductById } from '@/services/Product.service'
import React from 'react'
import { FaStar } from 'react-icons/fa'
import AddToCartButton from '@/app/_components/AddToCartButton'
import AddToWishlistButton from '@/app/_components/AddToWishlistButton'

export default async function page({ params }: { params: Promise<{ id: string }> }) {

  const res = await params
  const proudct = await getProductById(res.id)

  return (
    <div className='grid grid-cols-4 w-10/12 h-screen items-center mx-auto gap-4'>

      <div className='col-span-1'>
        <img className='w-full rounded-xl' src={proudct?.imageCover} alt={proudct?.title} />
      </div>

      <div className='col-span-3'>

        <div className='flex items-center'>
          <span className='rounded-2xl text-sm bg-emerald-500 p-3 mx-3'>{proudct?.category.name}</span>
          <span className='rounded-2xl text-sm bg-gray-400 p-3 mx-3'>{proudct?.brand.name}</span>
        </div>

        <h1 className='font-bold text-2xl mt-4'>{proudct?.title}</h1>

        <div className='flex items-center mt-2'>
          <span className='text-yellow-400'><FaStar /></span>
          <span className='ml-1'>{proudct?.ratingsAverage}</span>
        </div>

        <p className='text-gray-500 mt-3'>{proudct?.description}</p>

        <div className='mt-4 text-2xl font-bold text-emerald-600'>
          {proudct?.priceAfterDiscount ? (
            <div className='flex items-baseline gap-3'>
              <span>{proudct.priceAfterDiscount} EGP</span>
              <span className='text-base text-gray-400 line-through'>{proudct.price} EGP</span>
            </div>
          ) : (
            <span>{proudct?.price} EGP</span>
          )}
        </div>

        <div className='flex gap-3 mt-6'>
          {proudct && <AddToCartButton product={proudct} />}
          {proudct && <AddToWishlistButton product={proudct} />}
        </div>

      </div>

    </div>
  )
}

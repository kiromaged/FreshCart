"use client"

import { productType } from '@/types/proudct.type'
import { useWishlist } from '@/context/WishlistContext'
import { toast } from 'sonner'
import { FaHeart, FaRegHeart } from 'react-icons/fa'

interface Props {
  product: productType
}

export default function AddToWishlistButton({ product }: Props) {
  const { toggleWishlist, isWishlisted } = useWishlist()
  const wishlisted = isWishlisted(product.id)

  function handleToggle() {
    toggleWishlist(product)
    if (wishlisted) {
      toast.info('Removed from wishlist', { duration: 1500 })
    } else {
      toast.success(`${product.title.split(' ', 2).join(' ')} added to wishlist!`, {
        duration: 1500,
      })
    }
  }

  return (
    <button
      onClick={handleToggle}
      className={`flex items-center justify-center gap-2 w-1/2 rounded-2xl text-xl py-3 font-semibold cursor-pointer transition-all duration-200 border-2
        ${wishlisted
          ? 'bg-red-50 border-red-400 text-red-500 hover:bg-red-100'
          : 'bg-sky-500 border-sky-500 text-white hover:bg-sky-600 hover:scale-105'
        }`}
    >
      {wishlisted ? (
        <>
          <FaHeart className="text-red-500" />
          Wishlisted
        </>
      ) : (
        <>
          <FaRegHeart />
          Add to Wishlist
        </>
      )}
    </button>
  )
}

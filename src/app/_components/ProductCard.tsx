"use client"

import { productType } from '@/types/proudct.type'
import Link from 'next/link'
import { FaEye, FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { toast } from 'sonner'

interface propsProductType {
  product: productType
}

export default function ProductCard({ product }: propsProductType) {
  const { addToCart, isInCart, getItemQuantity } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const inCart      = isInCart(product.id)
  const qty         = getItemQuantity(product.id)
  const wishlisted  = isWishlisted(product.id)

  function handleAddToCart() {
    addToCart(product)
    toast.success(`${product.title.split(' ', 2).join(' ')} added to cart!`, {
      description: 'Go to cart to review your items.',
      duration: 2000,
    })
  }

  function handleToggleWishlist() {
    toggleWishlist(product)
    if (wishlisted) {
      toast.info(`Removed from wishlist`, { duration: 1500 })
    } else {
      toast.success(`${product.title.split(' ', 2).join(' ')} added to wishlist!`, {
        duration: 1500,
      })
    }
  }

  const addBtn = (
    <button
      onClick={handleAddToCart}
      className={`border-2 rounded-full w-10 h-10 font-bold text-lg transition-all duration-200 flex-shrink-0
        ${inCart
          ? 'bg-emerald-600 border-emerald-600 text-white scale-110'
          : 'bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600 hover:scale-110'
        }`}
      title={inCart ? `In cart (×${qty})` : 'Add to cart'}
    >
      {inCart ? qty : '+'}
    </button>
  )

  return (
    <div className="border-1 relative rounded-xl p-3 group transition-shadow hover:shadow-lg">

      {/* Action icons */}
      <div className="absolute top-4 right-1 z-10 flex flex-col gap-2">
        {/* Wishlist heart */}
        <button
          onClick={handleToggleWishlist}
          className={`bg-white border-2 shadow-xl rounded-full cursor-pointer w-8 h-8 flex justify-center items-center transition-all duration-200
            ${wishlisted
              ? 'border-red-400 text-red-500 scale-110'
              : 'border-gray-200 text-gray-400 hover:border-red-400 hover:text-red-400 hover:scale-110'
            }`}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlisted ? <FaHeart /> : <FaRegHeart />}
        </button>

        {/* Quick view */}
        <Link
          href={`/proudct/${product.id}`}
          className="bg-white border-2 border-gray-200 shadow-xl rounded-full cursor-pointer w-8 h-8 flex justify-center items-center hover:border-emerald-400 hover:text-emerald-500 hover:scale-110 transition-all duration-200"
          title="Quick view"
        >
          <FaEye />
        </Link>
      </div>

      <img src={product.imageCover} alt={product.title} className="w-full rounded-lg" />

      <p className="text-gray-400 mt-2 text-sm">{product.category.name}</p>
      <h3 className="text-gray-700 font-medium">{product.title.split(' ', 2).join(' ')}</h3>

      <div className="flex gap-1 items-center text-sm text-gray-500 mb-2">
        <FaStar className="text-yellow-400" />
        {product.ratingsAverage}
      </div>

      {product.priceAfterDiscount ? (
        <div className="flex justify-between items-center">
          <div className="flex items-baseline gap-1">
            <h2 className="font-extrabold text-emerald-600">{product.priceAfterDiscount} EGP</h2>
            <h3 className="text-sm text-gray-400 line-through font-bold">{product.price} EGP</h3>
          </div>
          {addBtn}
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <h2 className="font-bold text-gray-800">{product.price} EGP</h2>
          {addBtn}
        </div>
      )}

    </div>
  )
}

"use client"

import { useWishlist } from '@/context/WishlistContext'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { FaHeart, FaArrowLeft, FaShoppingCart, FaTrash, FaStar, FaEye } from 'react-icons/fa'
import { toast } from 'sonner'

export default function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist()
  const { addToCart, isInCart } = useCart()

  function handleRemove(productId: string) {
    removeFromWishlist(productId)
    toast.info('Removed from wishlist', { duration: 1500 })
  }

  function handleAddToCart(product: Parameters<typeof addToCart>[0]) {
    addToCart(product)
    toast.success(`${product.title.split(' ', 2).join(' ')} added to cart!`, { duration: 2000 })
  }


  function handleClearAll() {
    clearWishlist()
    toast.info('Wishlist cleared', { duration: 1500 })
  }

  // ── Empty state ─────────────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <div className="bg-red-50 rounded-full p-8">
          <FaHeart className="text-red-300 text-7xl" />
        </div>
        <h1 className="text-3xl font-bold text-gray-700">Your wishlist is empty</h1>
        <p className="text-gray-400 max-w-sm">
          Save your favourite products here and add them to your cart whenever you&apos;re ready.
        </p>
        <Link
          href="/shop"
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3 rounded-2xl transition-colors flex items-center gap-2"
        >
          <FaArrowLeft />
          Browse Products
        </Link>
      </div>
    )
  }

  // ── Filled wishlist ──────────────────────────────────────────────────────────
  return (
    <div className="w-10/12 mx-auto py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaHeart className="text-red-400" />
          My Wishlist
          <span className="bg-red-400 text-white text-sm font-semibold px-3 py-1 rounded-full">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </span>
        </h1>

        <div className="flex items-center gap-3">
          {/* Move all to cart */}
          <button
            onClick={() => {
              items.forEach((p) => addToCart(p))
              clearWishlist()
              toast.success('All items moved to cart!', { duration: 2000 })
            }}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium"
          >
            <FaShoppingCart />
            Add All to Cart
          </button>

          {/* Clear all */}
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 text-red-400 hover:text-red-600 border border-red-300 hover:border-red-500 px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium"
          >
            <FaTrash />
            Clear All
          </button>
        </div>
      </div>

      {/* Grid of wishlist items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((product) => {
          const price      = product.priceAfterDiscount ?? product.price
          const alreadyInCart = isInCart(product.id)

          return (
            <div
              key={product.id}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200 flex flex-col group"
            >
              {/* Image area */}
              <div className="relative">
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="w-full h-48 object-contain p-3 bg-gray-50"
                />

                {/* Discount badge */}
                {product.priceAfterDiscount && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
                  </span>
                )}

                {/* Hover overlay actions */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                  <Link
                    href={`/proudct/${product.id}`}
                    className="bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:text-emerald-500 transition-colors"
                    title="View product"
                  >
                    <FaEye />
                  </Link>
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:text-red-500 transition-colors"
                    title="Remove from wishlist"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-gray-400 uppercase tracking-wide">{product.category.name}</p>
                <Link href={`/proudct/${product.id}`}>
                  <h3 className="font-semibold text-gray-800 mt-1 hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                    {product.title}
                  </h3>
                </Link>

                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <FaStar className="text-yellow-400" />
                  {product.ratingsAverage}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="font-extrabold text-emerald-600 text-lg">{price} EGP</span>
                  {product.priceAfterDiscount && (
                    <span className="text-sm text-gray-400 line-through">{product.price} EGP</span>
                  )}
                </div>

                {/* Actions — single button row */}
                <div className="mt-auto pt-4 flex gap-2">
                  {alreadyInCart ? (
                    <Link
                      href="/cart"
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      <FaShoppingCart className="text-xs" />
                      View in Cart
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <FaShoppingCart className="text-xs" />
                      Add to Cart
                    </button>
                  )}

                  {/* Remove */}
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="w-10 h-10 rounded-xl bg-red-50 hover:bg-red-100 text-red-400 hover:text-red-600 flex items-center justify-center transition-colors flex-shrink-0"
                    title="Remove from wishlist"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-10 flex items-center justify-between">
        <Link
          href="/shop"
          className="flex items-center gap-2 text-gray-500 hover:text-emerald-600 text-sm transition-colors"
        >
          <FaArrowLeft className="text-xs" />
          Continue Shopping
        </Link>
        <Link
          href="/cart"
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-2.5 rounded-2xl transition-all active:scale-95"
        >
          <FaShoppingCart />
          Go to Cart
        </Link>
      </div>

    </div>
  )
}

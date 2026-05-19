"use client"

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { FaTrash, FaMinus, FaPlus, FaShoppingCart, FaArrowLeft } from 'react-icons/fa'
import { toast } from 'sonner'

export default function CartPage() {
  const { items, getTotalItems, getTotalPrice, removeFromCart, updateQuantity, clearCart } = useCart()
  
  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()

  function handleRemove(productId: string, title: string) {
    removeFromCart(productId)
    toast.error(`${title} removed from cart`, { duration: 1500 })
  }

  function handleClear() {
    clearCart()
    toast.error('Cart cleared', { duration: 1500 })
  }

  // ── Empty state ─────────────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <div className="bg-emerald-50 rounded-full p-8">
          <FaShoppingCart className="text-emerald-400 text-7xl" />
        </div>
        <h1 className="text-3xl font-bold text-gray-700">Your cart is empty</h1>
        <p className="text-gray-400 max-w-sm">
          Looks like you haven&apos;t added anything yet. Browse our products and find something you love!
        </p>
        <Link
          href="/shop"
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3 rounded-2xl transition-colors duration-200 flex items-center gap-2"
        >
          <FaArrowLeft />
          Continue Shopping
        </Link>
      </div>
    )
  }

  // ── Filled cart ─────────────────────────────────────────────────────────────
  return (
    <div className="w-10/12 mx-auto py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaShoppingCart className="text-emerald-500" />
          My Cart
          <span className="bg-emerald-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </span>
        </h1>
        <button
          onClick={handleClear}
          className="flex items-center gap-2 text-red-400 hover:text-red-600 border border-red-300 hover:border-red-500 px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium"
        >
          <FaTrash />
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── Items list ───────────────────────────────────────────────────── */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map((item) => {
            const effectivePrice = item.priceAfterDiscount ?? item.price
            const lineTotal = effectivePrice * item.quantity

            return (
              <div
                key={item.id}
                className="flex gap-4 items-center border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 bg-white"
              >
                {/* Image */}
                <Link href={`/proudct/${item.id}`} className="flex-shrink-0">
                  <img
                    src={item.imageCover}
                    alt={item.title}
                    className="w-24 h-24 object-contain rounded-xl border border-gray-100"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 uppercase tracking-wide">{item.category.name}</p>
                  <Link href={`/proudct/${item.id}`}>
                    <h3 className="font-semibold text-gray-800 truncate hover:text-emerald-600 transition-colors">
                      {item.title}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-bold text-emerald-600">{effectivePrice} EGP</span>
                    {item.priceAfterDiscount && (
                      <span className="text-sm text-gray-400 line-through">{item.price} EGP</span>
                    )}
                  </div>
                </div>

                {/* Quantity controls */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-emerald-500 hover:text-emerald-500 flex items-center justify-center transition-colors duration-150"
                    title="Decrease quantity"
                  >
                    <FaMinus className="text-xs" />
                  </button>

                  <span className="w-8 text-center font-bold text-gray-800 text-lg">{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-emerald-500 hover:text-emerald-500 flex items-center justify-center transition-colors duration-150"
                    title="Increase quantity"
                  >
                    <FaPlus className="text-xs" />
                  </button>
                </div>

                {/* Line total */}
                <div className="flex-shrink-0 text-right min-w-[80px]">
                  <p className="font-bold text-gray-800">{lineTotal.toFixed(2)}</p>
                  <p className="text-xs text-gray-400">EGP</p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => handleRemove(item.id, item.title.split(' ', 2).join(' '))}
                  className="flex-shrink-0 w-9 h-9 rounded-full bg-red-50 hover:bg-red-100 text-red-400 hover:text-red-600 flex items-center justify-center transition-all duration-150"
                  title="Remove item"
                >
                  <FaTrash className="text-sm" />
                </button>
              </div>
            )
          })}
        </div>

        {/* ── Order summary ────────────────────────────────────────────────── */}
        <div className="lg:col-span-1">
          <div className="border border-gray-100 rounded-2xl p-6 shadow-sm bg-white sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100">
              Order Summary
            </h2>

            {/* Item breakdown */}
            <div className="flex flex-col gap-3 mb-6">
              {items.map((item) => {
                const effectivePrice = item.priceAfterDiscount ?? item.price
                return (
                  <div key={item.id} className="flex justify-between text-sm text-gray-600">
                    <span className="truncate max-w-[150px]">
                      {item.title.split(' ', 2).join(' ')}
                      <span className="text-gray-400 ml-1">×{item.quantity}</span>
                    </span>
                    <span className="font-medium flex-shrink-0 ml-2">
                      {(effectivePrice * item.quantity).toFixed(2)} EGP
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Divider */}
            <div className="border-t border-dashed border-gray-200 my-4" />

            {/* Total */}
            <div className="flex justify-between items-center font-bold text-lg text-gray-800 mb-6">
              <span>Total</span>
              <span className="text-emerald-600">{totalPrice.toFixed(2)} EGP</span>
            </div>

            {/* Checkout CTA */}
            <Link
              href="/checkout"
              className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold py-3 rounded-2xl transition-all duration-200 text-lg shadow-md shadow-emerald-100 flex items-center justify-center gap-2"
            >
              Proceed to Checkout →
            </Link>

            {/* Continue shopping */}
            <Link
              href="/shop"
              className="mt-3 w-full flex justify-center items-center gap-2 text-gray-500 hover:text-emerald-600 text-sm transition-colors"
            >
              <FaArrowLeft className="text-xs" />
              Continue Shopping
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

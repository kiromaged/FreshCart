"use client"

import { productType } from '@/types/proudct.type'
import { useCart } from '@/context/CartContext'
import { toast } from 'sonner'
import { FaShoppingCart, FaCheck } from 'react-icons/fa'

interface Props {
  product: productType
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart, isInCart, getItemQuantity } = useCart()

  const inCart = isInCart(product.id)
  const qty = getItemQuantity(product.id)

  function handleAddToCart() {
    addToCart(product)
    toast.success(`${product.title.split(' ', 2).join(' ')} added to cart!`, {
      description: 'Go to cart to review your items.',
      duration: 2000,
    })
  }

  return (
    <button
      onClick={handleAddToCart}
      className={`flex items-center justify-center gap-2 w-1/2 rounded-2xl text-xl py-3 font-semibold cursor-pointer transition-all duration-200
        ${inCart
          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
          : 'bg-emerald-500 text-white hover:bg-emerald-600 hover:scale-105'
        }`}
    >
      {inCart ? (
        <>
          <FaCheck />
          In Cart ({qty})
        </>
      ) : (
        <>
          <FaShoppingCart />
          Add to Cart
        </>
      )}
    </button>
  )
}

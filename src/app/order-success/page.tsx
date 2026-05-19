"use client"

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  FaCheckCircle,
  FaHome,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaShoppingBag,
} from 'react-icons/fa'

interface OrderItem {
  product: {
    id: string
    title: string
    imageCover: string
    price: number
    priceAfterDiscount?: number
    category: { name: string }
  }
  quantity: number
}

interface OrderDetails {
  orderId: string
  items: OrderItem[]
  totalPrice: number
  shipping: {
    fullName: string
    phone: string
    address: string
    city: string
    notes: string
  }
  paymentMethod: string
  placedAt: string
}

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<OrderDetails | null>(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('freshcart_last_order')
      if (raw) setOrder(JSON.parse(raw))
    } catch {
      // ignore
    }
  }, [])

  const placedDate = order
    ? new Date(order.placedAt).toLocaleString('en-EG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : ''

  return (
    <div className="w-10/12 mx-auto py-12">

      {/* ── Success hero ──────────────────────────────────────────────── */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="bg-emerald-50 rounded-full p-6 mb-4 animate-bounce">
          <FaCheckCircle className="text-emerald-500 text-7xl" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Order Confirmed! 🎉</h1>
        <p className="text-gray-500 max-w-md">
          Thank you for your order! Your items will be delivered to you soon. Pay with cash when they arrive.
        </p>
        {order && (
          <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-3 flex items-center gap-3">
            <span className="text-sm text-gray-500">Order Reference:</span>
            <span className="font-mono font-bold text-emerald-700 text-lg tracking-widest">{order.orderId}</span>
          </div>
        )}
        {placedDate && (
          <p className="text-xs text-gray-400 mt-2">Placed on {placedDate}</p>
        )}
      </div>

      {order ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Order items ─────────────────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FaShoppingBag className="text-emerald-500" />
              Your Items
            </h2>

            {order.items.map(({ product, quantity }) => {
              const price = product.priceAfterDiscount ?? product.price
              return (
                <div
                  key={product.id}
                  className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
                >
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="w-20 h-20 object-contain rounded-xl border border-gray-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 uppercase tracking-wide">{product.category.name}</p>
                    <h3 className="font-semibold text-gray-800 truncate">{product.title}</h3>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-bold text-emerald-600">{price} EGP</span>
                      {product.priceAfterDiscount && (
                        <span className="text-xs text-gray-400 line-through">{product.price} EGP</span>
                      )}
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-gray-400">Qty: {quantity}</p>
                    <p className="font-bold text-gray-800">{(price * quantity).toFixed(2)} EGP</p>
                  </div>
                </div>
              )
            })}

            {/* Total row */}
            <div className="flex justify-end">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-4 flex items-center gap-4">
                <span className="text-gray-600 font-medium">Order Total:</span>
                <span className="text-2xl font-extrabold text-emerald-600">
                  {order.totalPrice.toFixed(2)} EGP
                </span>
              </div>
            </div>
          </div>

          {/* ── Delivery & payment info ──────────────────────────────── */}
          <div className="lg:col-span-1 flex flex-col gap-4">

            {/* Shipping details */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="text-emerald-500" />
                Delivery Address
              </h3>
              <div className="flex flex-col gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FaShoppingBag className="text-gray-300 flex-shrink-0" />
                  <span className="font-semibold text-gray-800">{order.shipping.fullName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaPhoneAlt className="text-gray-300 flex-shrink-0" />
                  <span>{order.shipping.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <FaMapMarkerAlt className="text-gray-300 flex-shrink-0 mt-0.5" />
                  <span>{order.shipping.address}, {order.shipping.city}</span>
                </div>
                {order.shipping.notes && (
                  <p className="text-gray-400 text-xs italic mt-1 border-t border-gray-100 pt-2">
                    Note: {order.shipping.notes}
                  </p>
                )}
              </div>
            </div>

            {/* Payment method */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaMoneyBillWave className="text-emerald-500" />
                Payment
              </h3>
              <div className="flex items-center gap-3 bg-emerald-50 rounded-xl p-3">
                <FaMoneyBillWave className="text-emerald-500 text-2xl flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">{order.paymentMethod}</p>
                  <p className="text-xs text-gray-500">Amount due on delivery</p>
                </div>
                <span className="ml-auto font-bold text-emerald-600">
                  {order.totalPrice.toFixed(2)} EGP
                </span>
              </div>
            </div>

            {/* Estimated delivery note */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-700">
              🚚 <strong>Estimated delivery:</strong> 2–5 business days. Our team will contact you before delivery.
            </div>

          </div>
        </div>
      ) : (
        /* Fallback if no order in session */
        <div className="text-center text-gray-400 py-10">
          <p>No order details found. Your order was still placed successfully!</p>
        </div>
      )}

      {/* ── Action buttons ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
        <Link
          href="/"
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3 rounded-2xl transition-all active:scale-95"
        >
          <FaHome />
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="flex items-center gap-2 border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-semibold px-8 py-3 rounded-2xl transition-all"
        >
          <FaShoppingBag />
          Continue Shopping
        </Link>
      </div>

    </div>
  )
}

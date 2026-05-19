"use client"

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  FaArrowLeft,
  FaCheck,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaShoppingBag,
  FaUser,
} from 'react-icons/fa'
import { toast } from 'sonner'

interface ShippingForm {
  fullName: string
  phone: string
  address: string
  city: string
  notes: string
}

const CITIES = [
  'Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima', 'Port Said',
  'Suez', 'Luxor', 'Mansoura', 'Tanta', 'Asyut', 'Ismailia',
  'Faiyum', 'Zagazig', 'Damietta', 'Aswan', 'Minya', 'Hurghada',
  'Sohag', 'Beni Suef', 'Qena', 'Sharm El Sheikh',
]

export default function CheckoutPage() {
  const { items, getTotalPrice, getTotalItems, clearCart } = useCart()
  const router = useRouter()

  const [form, setForm] = useState<ShippingForm>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Partial<ShippingForm>>({})
  const [loading, setLoading] = useState(false)

  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()

  // ── Redirect if cart is empty ─────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <div className="bg-emerald-50 rounded-full p-8">
          <FaShoppingBag className="text-emerald-400 text-7xl" />
        </div>
        <h1 className="text-3xl font-bold text-gray-700">Your cart is empty</h1>
        <p className="text-gray-400 max-w-sm">
          Add some products before checking out.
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

  // ── Validation ───────────────────────────────────────────────────────────
  function validate(): boolean {
    const newErrors: Partial<ShippingForm> = {}

    if (!form.fullName.trim() || form.fullName.trim().length < 3)
      newErrors.fullName = 'Full name must be at least 3 characters'

    if (!form.phone.trim() || !/^(01)[0-9]{9}$/.test(form.phone.trim()))
      newErrors.phone = 'Enter a valid Egyptian phone number (e.g. 01012345678)'

    if (!form.address.trim() || form.address.trim().length < 10)
      newErrors.address = 'Please enter your full street address (min 10 chars)'

    if (!form.city)
      newErrors.city = 'Please select your city'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ── Place order ──────────────────────────────────────────────────────────
  async function handlePlaceOrder() {
    if (!validate()) return

    setLoading(true)

    // Simulate an API call delay (replace with real API integration later)
    await new Promise((r) => setTimeout(r, 1500))

    // Generate a local order reference
    const orderId = `FC-${Date.now().toString(36).toUpperCase()}`

    // Persist order details for the success page
    sessionStorage.setItem(
      'freshcart_last_order',
      JSON.stringify({
        orderId,
        items: items.map(item => ({
          product: {
            id: item.id,
            title: item.title,
            imageCover: item.imageCover,
            price: item.price,
            priceAfterDiscount: item.priceAfterDiscount,
            category: item.category,
          },
          quantity: item.quantity,
        })),
        totalPrice,
        shipping: form,
        paymentMethod: 'Cash on Delivery',
        placedAt: new Date().toISOString(),
      })
    )

    clearCart()
    setLoading(false)

    toast.success('Order placed successfully! 🎉', { duration: 2000 })
    router.push('/order-success')
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof ShippingForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const shippingFee = 0          // free shipping
  const grandTotal  = totalPrice + shippingFee

  // ── UI ───────────────────────────────────────────────────────────────────
  return (
    <div className="w-10/12 mx-auto py-10">

      {/* ── Breadcrumb ─────────────────────────────────────────────────── */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/cart" className="hover:text-emerald-600 flex items-center gap-1 transition-colors">
          <FaArrowLeft className="text-xs" /> Cart
        </Link>
        <span>/</span>
        <span className="text-gray-700 font-medium">Checkout</span>
      </nav>

      {/* ── Step indicator ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-0 mb-10">
        {['Cart', 'Checkout', 'Confirmation'].map((step, i) => (
          <div key={step} className="flex items-center">
            <div className={`flex items-center gap-2 ${i < 2 ? 'text-emerald-600 font-semibold' : 'text-gray-300'}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                ${i === 0 ? 'bg-emerald-100 text-emerald-600 ring-2 ring-emerald-400'
                  : i === 1 ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-400'}`}>
                {i === 0 ? <FaCheck className="text-xs" /> : i + 1}
              </div>
              <span className="text-sm">{step}</span>
            </div>
            {i < 2 && <div className={`w-12 h-0.5 mx-2 ${i < 1 ? 'bg-emerald-400' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── Left: Form ──────────────────────────────────────────────── */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Shipping info card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-5">
              <FaMapMarkerAlt className="text-emerald-500" />
              Shipping Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Full name */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                  <FaUser className="text-emerald-400 text-xs" /> Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Ahmed Mohamed"
                  className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                    ${errors.fullName ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-emerald-400'}`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500">{errors.fullName}</p>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                  <FaPhoneAlt className="text-emerald-400 text-xs" /> Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="01012345678"
                  className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                    ${errors.phone ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-emerald-400'}`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* City */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">City *</label>
                <select
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors bg-white
                    ${errors.city ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-emerald-400'}`}
                >
                  <option value="">Select your city</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.city && (
                  <p className="text-xs text-red-500">{errors.city}</p>
                )}
              </div>

              {/* Street address — full width */}
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm font-medium text-gray-600">Street Address *</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Building, street, neighbourhood..."
                  className={`border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors
                    ${errors.address ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-emerald-400'}`}
                />
                {errors.address && (
                  <p className="text-xs text-red-500">{errors.address}</p>
                )}
              </div>

              {/* Notes — full width */}
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm font-medium text-gray-600">Delivery Notes (optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Any special instructions for the delivery rider..."
                  className="border border-gray-200 focus:border-emerald-400 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors resize-none"
                />
              </div>

            </div>
          </div>

          {/* Payment method card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-5">
              <FaMoneyBillWave className="text-emerald-500" />
              Payment Method
            </h2>

            {/* Cash on Delivery — selected & only option */}
            <label
              htmlFor="cod"
              className="flex items-center gap-4 border-2 border-emerald-400 bg-emerald-50 rounded-2xl p-4 cursor-pointer"
            >
              <input
                id="cod"
                type="radio"
                name="paymentMethod"
                value="cod"
                defaultChecked
                className="accent-emerald-500 w-4 h-4"
              />
              <div className="flex items-center gap-3 flex-1">
                <div className="bg-emerald-100 rounded-xl p-2.5">
                  <FaMoneyBillWave className="text-emerald-600 text-xl" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Cash on Delivery</p>
                  <p className="text-sm text-gray-500">Pay in cash when your order arrives</p>
                </div>
              </div>
              <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                Free
              </span>
            </label>

            <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
              <FaCheck className="text-emerald-400" />
              Please have the exact amount ready when the delivery arrives.
            </p>
          </div>

        </div>

        {/* ── Right: Order summary ────────────────────────────────────── */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-6">

            <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100 flex items-center gap-2">
              <FaShoppingBag className="text-emerald-500" />
              Order Summary
              <span className="ml-auto bg-emerald-100 text-emerald-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                {totalItems} items
              </span>
            </h2>

            {/* Items */}
            <div className="flex flex-col gap-3 max-h-56 overflow-y-auto pr-1 mb-4">
              {items.map((item) => {
                const price = item.priceAfterDiscount ?? item.price
                return (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.imageCover}
                      alt={item.title}
                      className="w-12 h-12 object-contain rounded-lg border border-gray-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-600 font-medium truncate">{item.title}</p>
                      <p className="text-xs text-gray-400">×{item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-700 flex-shrink-0">
                      {(price * item.quantity).toFixed(2)} EGP
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="border-t border-dashed border-gray-200 pt-4 flex flex-col gap-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium">{totalPrice.toFixed(2)} EGP</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-emerald-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Payment</span>
                <span className="font-medium">Cash on Delivery</span>
              </div>
            </div>

            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-lg text-gray-800">
              <span>Total</span>
              <span className="text-emerald-600">{grandTotal.toFixed(2)} EGP</span>
            </div>

            {/* Place order button */}
            <button
              id="place-order-btn"
              onClick={handlePlaceOrder}
              disabled={loading}
              className={`mt-5 w-full py-3.5 rounded-2xl text-white font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md
                ${loading
                  ? 'bg-emerald-300 cursor-not-allowed'
                  : 'bg-emerald-500 hover:bg-emerald-600 active:scale-95 shadow-emerald-100'
                }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Placing Order...
                </>
              ) : (
                <>
                  <FaCheck />
                  Place Order
                </>
              )}
            </button>

            <Link
              href="/cart"
              className="mt-3 w-full flex justify-center items-center gap-1 text-gray-400 hover:text-emerald-600 text-sm transition-colors"
            >
              <FaArrowLeft className="text-xs" /> Back to Cart
            </Link>

          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { productType } from "@/types/proudct.type"
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react"

// ─── Types ────────────────────────────────────────────────────────────────────

export interface WishlistState {
  items: productType[]
}

type WishlistAction =
  | { type: "ADD_ITEM"; product: productType }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "TOGGLE_ITEM"; product: productType }
  | { type: "CLEAR_WISHLIST" }
  | { type: "LOAD_WISHLIST"; items: productType[] }

// ─── Reducer ──────────────────────────────────────────────────────────────────

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case "ADD_ITEM":
      if (state.items.some((i) => i.id === action.product.id)) return state
      return { items: [...state.items, action.product] }

    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.id !== action.productId) }

    case "TOGGLE_ITEM": {
      const exists = state.items.some((i) => i.id === action.product.id)
      return exists
        ? { items: state.items.filter((i) => i.id !== action.product.id) }
        : { items: [...state.items, action.product] }
    }

    case "CLEAR_WISHLIST":
      return { items: [] }

    case "LOAD_WISHLIST":
      return { items: action.items }

    default:
      return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface WishlistContextValue {
  items: productType[]
  totalWishlist: number
  addToWishlist: (product: productType) => void
  removeFromWishlist: (productId: string) => void
  toggleWishlist: (product: productType) => void
  clearWishlist: () => void
  isWishlisted: (productId: string) => boolean
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined)

// ─── Provider ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "freshcart_wishlist"

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] })

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: productType[] = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          dispatch({ type: "LOAD_WISHLIST", items: parsed })
        }
      }
    } catch {
      // ignore
    }
  }, [])

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
  }, [state.items])

  const addToWishlist    = (product: productType) => dispatch({ type: "ADD_ITEM", product })
  const removeFromWishlist = (productId: string) => dispatch({ type: "REMOVE_ITEM", productId })
  const toggleWishlist   = (product: productType) => dispatch({ type: "TOGGLE_ITEM", product })
  const clearWishlist    = () => dispatch({ type: "CLEAR_WISHLIST" })
  const isWishlisted     = (productId: string) => state.items.some((i) => i.id === productId)

  return (
    <WishlistContext.Provider
      value={{
        items: state.items,
        totalWishlist: state.items.length,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        clearWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error("useWishlist must be used inside <WishlistProvider>")
  return ctx
}

import React, { createContext, useContext, useMemo, useReducer, useEffect } from 'react'

const CartContext = createContext()

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { item, qty: incQty = 1 } = action
      const existing = state.items[item.id]
      const qty = (existing?.quantity || 0) + Number(incQty || 1)
      const newItems = {
        ...state.items,
        [item.id]: { ...item, quantity: qty }
      }
      return { ...state, items: newItems }
    }
    case 'REMOVE': {
      const { id } = action
      const newItems = { ...state.items }
      delete newItems[id]
      return { ...state, items: newItems }
    }
    case 'DECREMENT': {
      const { id } = action
      const existing = state.items[id]
      if (!existing) return state
      const qty = existing.quantity - 1
      const newItems = { ...state.items }
      if (qty <= 0) delete newItems[id]
      else newItems[id] = { ...existing, quantity: qty }
      return { ...state, items: newItems }
    }
    case 'CLEAR': {
      return { ...state, items: {} }
    }
    case 'HYDRATE': {
      return action.state
    }
    default:
      return state
  }
}

const initialState = { items: {} }

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart_state')
      if (raw) {
        const parsed = JSON.parse(raw)
        dispatch({ type: 'HYDRATE', state: parsed })
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('cart_state', JSON.stringify(state))
    } catch {}
  }, [state])

  const value = useMemo(() => {
    const itemsArray = Object.values(state.items)
    const count = itemsArray.reduce((sum, it) => sum + it.quantity, 0)
    const total = itemsArray.reduce((sum, it) => sum + Number(it.price) * it.quantity, 0)
    return {
      state,
      count,
      total,
      add: (item, qty = 1) => dispatch({ type: 'ADD', item, qty }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      decrement: (id) => dispatch({ type: 'DECREMENT', id }),
      clear: () => dispatch({ type: 'CLEAR' })
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}

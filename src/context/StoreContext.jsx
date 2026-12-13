import { createContext, useContext, useEffect, useState } from 'react'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
    const [cart, setCart] = useState([])
    const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('orders')) ?? [])

    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders))
    }, [orders])

    const addToCart = (product) =>
        setCart((items) => {
            const found = items.find((i) => i.id === product.id)
            return found
                ? items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
                : [...items, { ...product, qty: 1 }]
        })

    const removeFromCart = (id) => setCart((items) => items.filter((i) => i.id !== id))

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

    const placeOrder = () => {
        const order = {
            id: Date.now(),
            items: cart,
            total,
            date: new Date().toLocaleString(),
        }
        setOrders((prev) => [order, ...prev])
        setCart([]) // clear cart after mock payment
        return order
    }

    return (
        <StoreContext.Provider
            value={{ cart, orders, total, addToCart, removeFromCart, placeOrder }}
        >
            {children}
        </StoreContext.Provider>
    )
}

export const useStore = () => useContext(StoreContext)
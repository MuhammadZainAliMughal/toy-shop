import { useState } from 'react'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function ProductList() {
    const [query, setQuery] = useState('')
    const { addToCart, cart } = useStore()

    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
    )
    const itemCount = cart.reduce((sum, i) => sum + i.qty, 0)

    return (
        <section>
            <div className="toolbar">
                <input
                    type="text"
                    aria-label="Search toys"
                    placeholder="Search toys..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <p aria-live="polite">Items in cart: {itemCount}</p>
            </div>

            <ul className="grid">
                {filtered.map((p) => (
                    <li key={p.id} className="card">
                        <div className="emoji">{p.image}</div>
                        <h3>{p.name}</h3>
                        <p className="price">Rs. {p.price.toLocaleString()}</p>
                        <button onClick={() => addToCart(p)}>Add to Cart</button>
                    </li>
                ))}
            </ul>

            {filtered.length === 0 && <p>No toys found.</p>}
        </section>
    )
}
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function Cart() {
    const { cart, total, removeFromCart } = useStore()

    if (cart.length === 0) return <p>Your cart is empty. <Link to="/">Shop toys</Link></p>

    return (
        <section>
            <h2>Your Cart</h2>
            <ul>
                {cart.map((i) => (
                    <li key={i.id}>
                        {i.image} {i.name} x {i.qty} = Rs. {(i.price * i.qty).toLocaleString()}
                        <button onClick={() => removeFromCart(i.id)}>Remove</button>
                    </li>
                ))}
            </ul>
            <p><strong>Total: Rs. {total.toLocaleString()}</strong></p>
            <Link to="/checkout">Proceed to Checkout</Link>
        </section>
    )
}
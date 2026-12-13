import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function Checkout() {
    const { cart, total, placeOrder } = useStore()
    const navigate = useNavigate()

    if (cart.length === 0) return <p>Cart is empty.</p>

    const handlePlaceOrder = () => {
        placeOrder()
        navigate('/orders')
    }

    return (
        <section>
            <h2>Checkout</h2>
            <h3>Order Summary</h3>
            <ul>
                {cart.map((i) => (
                    <li key={i.id}>{i.name} x {i.qty}: Rs. {(i.price * i.qty).toLocaleString()}</li>
                ))}
            </ul>
            <p><strong>Total: Rs. {total.toLocaleString()}</strong></p>
            <button onClick={handlePlaceOrder}>Place Order (Mock Payment)</button>
        </section>
    )
}
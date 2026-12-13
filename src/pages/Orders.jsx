import { useStore } from '../context/StoreContext'

export default function Orders() {
    const { orders } = useStore()

    if (orders.length === 0) return <p>No orders yet.</p>

    return (
        <section>
            <h2>My Orders</h2>
            {orders.map((o) => (
                <div key={o.id} className="order">
                    <p><strong>{o.date}</strong> | Total: Rs. {o.total.toLocaleString()}</p>
                    <ul>
                        {o.items.map((i) => <li key={i.id}>{i.name} x {i.qty}</li>)}
                    </ul>
                </div>
            ))}
        </section>
    )
}
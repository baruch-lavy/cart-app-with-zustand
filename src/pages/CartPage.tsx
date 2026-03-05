import { useStore } from "../store/store"


export default function CartPage() {
    const { cartItems, removeFromCart, clearCart } = useStore();
    return (
        <div className="cart-page">
            <h1>Cart Page</h1>
            <p>Use global state to keep the cart in sync everywhere</p>
            <p>The products come from a JSON file, and both the shop page and the cart page read the same Zustand store.</p>
            <div className="cart-items">
                {cartItems.filter(item => item.quantity > 0).map((item) => (
                    <div key={item.id} className="cart-item">   
                        <h3>{item.name}</h3>
                        <p>Quantity: {item.quantity}</p>
                        <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                        <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                ))}
            </div>
            <button className="clear-cart-btn" onClick={clearCart}>{cartItems.filter(item => item.quantity > 0).length > 0 ? "Clear Cart" : "Cart is Empty"}</button>
        </div>
    )
}
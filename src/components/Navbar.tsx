import { Outlet } from "react-router";
import { useNavigate } from "react-router";
import { useStore } from "../store/store";

export default function Navbar() {
    const  { cartItems } = useStore()
    const navigate = useNavigate()
    return (
        <nav className="navbar">
            <h1>Starter Store</h1>
            <div className="nav-links">
                <button onClick={() => navigate('/')}>Shop</button>
                <button onClick={() => navigate('/cart')}>Cart {cartItems.reduce((acc, item) => acc + item.quantity, 0)}</button>
            </div>
        <Outlet />
        </nav>
    )
}
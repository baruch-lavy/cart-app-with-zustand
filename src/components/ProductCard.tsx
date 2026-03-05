import { type Product } from "../data/products";
import { useStore } from "../store/store";

const cartItems = useStore.getState().cartItems;

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, removeOneItemFromCart } = useStore();
  const cartItem = cartItems.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>${product.price.toFixed(2)}</p>
      <div className="cart-btns">
        <span className="quantity">In Cart: {quantity}</span>
        <button onClick={() => addToCart(product)}>+</button>
        <button
          disabled={quantity === 0}
          onClick={() => removeOneItemFromCart(product.id)}
        >
          -
        </button>
      </div>
    </div>
  );
}

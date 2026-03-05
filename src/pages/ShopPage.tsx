import { useStore } from "../store/store";
import ProductCard from "../components/ProductCard";

export default function ShopPage() {
  const { items } = useStore();

  return (
    <div className="shop-page">
      <h2>Use global state to keep the cart in sync everywhere</h2>
      <p>
        The products come from a JSON file, and both the shop page and the cart
        page read the same Zustand store.
      </p>
      <div className="products">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

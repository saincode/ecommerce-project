
import { Product } from './Product';

export function ProductsGrid({ products, loadCart }) {

  if (products.length === 0) {
    return (
      <div className="products-grid-empty">
        <p>No products found. Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => {

        return (
          <Product key={product.id} product={product} loadCart={loadCart} />
        );
      })}

    </div>
  )
}
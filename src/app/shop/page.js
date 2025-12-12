import ProductShelf from '@/components/ProductShelf';
import Header from '@/components/Header';
import { fetchProducts } from '@/lib/productService';

export default async function Shop() {
  const products = await fetchProducts();

  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <div className="page-content">
          <h1>Shop</h1>
          <ProductShelf products={products} />
        </div>
      </main>

      <footer className="site-footer">FreshField 2025</footer>
    </div>
  );
}


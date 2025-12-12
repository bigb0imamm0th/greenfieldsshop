import CartDropdown from '@/components/CartDropdown';
import Header from '@/components/Header';

export default function Cart() {
  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <div className="page-content">
          <CartDropdown />
        </div>
      </main>

      <footer className="site-footer">FreshField 2025</footer>
    </div>
  );
}


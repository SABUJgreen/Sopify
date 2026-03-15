import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Lumen Skin Lab</h3>
          <p>Clinical-grade glow for sensitive skin.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/shop">Shop All</Link>
          <br />
          <Link href="/collections">Collections</Link>
          <br />
          <Link href="/cart">Cart</Link>
        </div>
        <div>
          <h4>Support</h4>
          <Link href="/contact">Contact</Link>
          <br />
          <Link href="/shipping-returns">Shipping & Returns</Link>
          <br />
          <Link href="/faq">FAQ</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <Link href="/privacy">Privacy Policy</Link>
          <br />
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

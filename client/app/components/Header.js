import Link from "next/link";

export default function Header() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="logo" aria-label="Lumen Skin Lab home">
          <img src="/images/logo.svg" alt="Lumen Skin Lab" style={{ height: "42px" }} />
        </Link>
        <nav className="nav-links">
          <Link href="/shop">Shop All</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/about">About</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/track-order">Track Order</Link>
          <Link href="/cart">Cart</Link>
        </nav>
      </div>
    </header>
  );
}

import Image from "next/image";

const products = [
  ["Fenty Skin Rich Dip Bubble Bath", "Ksh 8,500", "/images/asset-24.jpg"],
  ["Fenty Skin Vanilla Flowers Body Milk", "Ksh 6,449", "/images/asset-29.jpg"],
  ["Fenty Beauty Total Cleans'r Cleanser", "Ksh 6,850", "/images/asset-31.jpg"],
  ["Fenty Skin Start'rs Mini Set", "Ksh 10,649", "/images/asset-38.jpg"],
];

const lancome = [
  ["Lancome Teint Idole Ultra Wear Foundation", "Ksh 7,750", "/images/asset-43.jpg"],
  ["Lancome Teint Idole Ultra Wear Foundation 310", "Ksh 7,750", "/images/asset-44.jpg"],
  ["Lancome Teint Idole Ultra Wear Foundation 320", "Ksh 7,750", "/images/asset-45.jpg"],
  ["Lancome Teint Idole Ultra Wear Foundation 350", "Ksh 7,750", "/images/asset-46.jpg"],
];

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>;
}

function CartIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.1h10.5l2-7.1H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>;
}

function HeartIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.6a5.4 5.4 0 0 0 1.1-8.8Z"/></svg>;
}

function ProductCard({ name, price, image }: { name: string; price: string; image: string }) {
  return (
    <article className="product-card">
      <button className="heart" aria-label={`Save ${name}`}><HeartIcon /></button>
      <div className="product-image"><img src={image} alt={name} /></div>
      <h3>{name}</h3>
      <p>{price}</p>
      <div className="quantity"><button aria-label="Decrease quantity">−</button><span>1</span><button aria-label="Increase quantity">+</button></div>
      <button className="add-cart">Add to Cart</button>
    </article>
  );
}

export default function Home() {
  const categories = [
    ["Makeup", "/images/asset-20.jpg"],
    ["Skincare", "/images/asset-10.webp"],
    ["Fragrance", "/images/asset-34.jpg"],
    ["Haircare", "/images/asset-35.jpg"],
    ["Accessories", "/images/asset-25.jpg"],
  ];

  return (
    <main>
      <header>
        <div className="topbar">
          <a className="logo" href="#"><img src="/images/asset-7.png" alt="Lintons Beauty World" /></a>
          <form className="search" role="search"><SearchIcon /><input aria-label="Search" placeholder="I'm looking for ..." /></form>
          <div className="header-actions"><a href="#"><CartIcon /><span className="cart-dot">0</span></a><a href="#" className="account">● <span>Log in</span></a></div>
        </div>
        <nav className="nav" aria-label="Main navigation">
          {["Shop All", "Loyalty Page", "Brands", "Makeup", "Skincare", "Fragrance", "Haircare", "Accessories", "Gift Card"].map((item) => <a href="#shop" key={item}>{item}</a>)}
        </nav>
      </header>

      <section className="product-section" id="shop">
        <div className="section-heading"><h1>What's New</h1><a href="#">See More</a></div>
        <div className="arrow left">‹</div>
        <div className="product-grid">{products.map((p) => <ProductCard key={p[0]} name={p[0]} price={p[1]} image={p[2]} />)}</div>
        <div className="arrow right">›</div>
      </section>

      <section className="campaign">
        <div className="campaign-copy">
          <p>THE NEW FEMININE FRAGRANCE</p>
          <h2>CAROLINA HERRERA</h2>
          <strong>LA BOMBA</strong>
          <a href="#">Shop Now</a>
        </div>
        <img src="/images/asset-20.jpg" alt="Beauty campaign" />
      </section>

      <section className="benefits">
        <div><span>100%</span><p><b>100%</b><br />Genuine<br />Products</p></div>
        <div><span>♛</span><p>Free Delivery on All<br />Orders above Ksh 10,000</p></div>
        <div><span>❖</span><p>Enjoy exclusive perks<br />with our loyalty program</p></div>
        <div><span>◉</span><p>Personalized<br />consultations &amp; spa services</p></div>
        <div><span>◎</span><p>One stop shop for<br />world-renowned brands</p></div>
      </section>

      <section className="categories">
        <h2>Shop By Category</h2>
        <div>{categories.map(([name, image]) => <a href="#shop" key={name}><span><img src={image} alt={name} /></span><b>{name}</b></a>)}</div>
      </section>

      <section className="product-section lancome">
        <div className="section-heading"><h2>Lancome Foundation</h2><a href="#">See More</a></div>
        <div className="arrow left">‹</div>
        <div className="product-grid">{lancome.map((p) => <ProductCard key={p[0]} name={p[0]} price={p[1]} image={p[2]} />)}</div>
        <div className="arrow right">›</div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/images/asset-7.png" alt="Lintons Beauty World" />
            <p>Premium beauty, fragrance and skincare, thoughtfully selected for you.</p>
            <div className="social-links"><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="TikTok">tk</a><a href="#" aria-label="X">x</a></div>
          </div>
          <div className="footer-links"><h3>Shop</h3><a href="#">Makeup</a><a href="#">Skincare</a><a href="#">Fragrance</a><a href="#">Haircare</a><a href="#">Gift Cards</a></div>
          <div className="footer-links"><h3>Help &amp; Information</h3><a href="#">Delivery Information</a><a href="#">Returns &amp; Exchanges</a><a href="#">Help / FAQs</a><a href="#">Contact Us</a><a href="#">Store Locations</a></div>
          <div className="footer-links"><h3>Company</h3><a href="#">About Lintons</a><a href="#">Our Services</a><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a></div>
          <div className="newsletter"><h3>Stay in the know</h3><p>Sign up for new arrivals, offers and beauty inspiration.</p><form><input aria-label="Email address" type="email" placeholder="Email address" /><button type="submit">Subscribe</button></form></div>
        </div>
        <div className="footer-bottom"><p>© 2026 Lintons Beauty World. All rights reserved.</p><div><span>VISA</span><span>mastercard</span><span>M-PESA</span></div></div>
      </footer>
    </main>
  );
}

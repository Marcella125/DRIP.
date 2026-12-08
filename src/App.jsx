import { useEffect, useMemo, useState } from 'react';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
const image = (name) => asset(`DRIP/${name}`);

const drinks = [
  {
    name: 'Iced Coffee', image: 'iced-latte.webp', alt: 'Iced latte', color: 'peach', category: 'coffee', eyebrow: 'Cool & classic',
    options: ['Salted Caramel', 'Vanilla Bean', 'Spanish Latte', 'White Chocolate Mocha', 'Pistachio Cream'],
    price: 450000,
    optionPrices: { 'Salted Caramel': 475000, 'Vanilla Bean': 450000, 'Spanish Latte': 500000, 'White Chocolate Mocha': 525000, 'Pistachio Cream': 550000 },
  },
  {
    name: 'Hot Coffee', image: 'hot-latte.webp', alt: 'Hot latte', color: 'mint', category: 'coffee', eyebrow: 'Warm & focused',
    options: ['French Vanilla', 'Caramel', 'Hazelnut', 'Dark Chocolate Mocha', 'Cinnamon Brown Sugar'],
    price: 400000,
    optionPrices: { 'French Vanilla': 425000, Caramel: 425000, Hazelnut: 450000, 'Dark Chocolate Mocha': 500000, 'Cinnamon Brown Sugar': 475000 },
  },
  { name: 'Mocha', image: 'mocha.webp', alt: 'Mocha', color: 'pink', category: 'special', eyebrow: 'Deep & silky', description: 'Deep chocolate meets bold coffee in every sip.', price: 500000 },
  { name: 'Pumpkin', image: 'pumpkin.webp', alt: 'Pumpkin drink', color: 'pink', category: 'special', eyebrow: 'Soft & spiced', description: 'Warm spice, soft sweetness, and full cozy flavor.', price: 525000 },
  { name: 'Hot Chocolate', image: 'hot-chocolate.webp', alt: 'Hot chocolate', color: 'peach', category: 'comfort', eyebrow: 'Rich & smooth', description: 'Rich cocoa topped with a cloud of cream.', price: 450000 },
  { name: 'Sahlab', image: 'sahlab.webp', alt: 'Sahlab', color: 'gold', category: 'comfort', eyebrow: 'Creamy & cozy', description: 'A warm, comforting classic with a creamy finish.', price: 425000 },
];

const flavorImages = {
  'Salted Caramel': 'salted-caramel.webp',
};

const menuItems = drinks.flatMap((drink) => drink.options
  ? drink.options.map((flavor) => ({ ...drink, image: flavorImages[flavor] ?? drink.image, id: `${drink.name}-${flavor}`, flavor, displayName: flavor, price: drink.optionPrices[flavor] }))
  : [{ ...drink, id: drink.name, flavor: null, displayName: drink.name }]);

const sweets = [
  ['Cheese Croissant', 'generated/cheese-croissant.webp', 300000], ['Brownie', 'generated/brownie.webp', 280000], ['Cookie', 'generated/cookie.webp', 250000], ['Éclair', 'generated/eclair.webp', 320000],
  ['Cheesecake', 'generated/cheesecake.webp', 400000], ['Chocolate Croissant', 'generated/chocolate-croissant.webp', 320000], ['Chocolate Cake', 'generated/chocolate-cake.webp', 420000], ['Cinnamon Roll', 'generated/cinnamon-roll.webp', 300000],
];

const formatPrice = (price) => `${price.toLocaleString('en-US')} L.L.`;

function ArrowIcon({ diagonal = false }) {
  return diagonal
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a className="brand" href="#top" aria-label="DRIP home" onClick={close}><img src={image('logo-green.webp')} alt="DRIP" width="150" height="96" decoding="async" /></a>
      <nav className={open ? 'is-open' : ''} aria-label="Main navigation">
        <a href="#story" onClick={close}>Our story</a>
        <a href="#menu" onClick={close}>Menu</a>
        <a href="#sweets" onClick={close}>Sweets</a>
        <a href="#footer" onClick={close}>Contact</a>
      </nav>
      <a className="nav-cta" href="#menu">Pick your drip <ArrowIcon /></a>
      <button className={`menu-toggle${open ? ' is-open' : ''}`} type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}><span /><span /></button>
    </header>
  );
}

function SectionLabel({ number, children, light = false }) {
  return <div className={`section-label${light ? ' light-label' : ''}`}><span>{number}</span>{children}</div>;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Freshly poured</p>
        <h1>Good days<br />start with<br /><em>a DRIP.</em></h1>
        <p className="hero-intro">Bold coffee, made your way.</p>
        <div className="hero-actions">
          <a className="button hero-cta" href="#menu">Explore the Menu <ArrowIcon diagonal /></a>
        </div>
      </div>
      <div className="hero-visual hero-banner-visual">
        <picture className="hero-banner-picture">
          <source media="(max-width: 760px)" srcSet={asset('banner-mobile.webp')} width="900" height="1438" />
          <img className="hero-banner-image" src={asset('banner.webp')} alt="A customer receiving coffee from the DRIP street-side café" width="1600" height="666" fetchPriority="high" decoding="async" />
        </picture>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="intro about-section section-pad" id="story">
      <div className="about-heading">
        <p className="section-kicker">01 — About DRIP</p>
        <h2 className="section-title">Coffee for wherever<br />life takes you.</h2>
        <div className="section-subtitle">A quick stop or a long catch-up. <span>There’s always time for a DRIP.</span></div>
      </div>
      <div className="about-collage">
        <figure className="about-photo about-photo-tall">
          <img src={asset('about-2.webp')} alt="Coffee and a croissant on a sunlit café table" loading="lazy" decoding="async" />
        </figure>
        <figure className="about-photo about-photo-main">
          <picture>
            <source media="(max-width: 760px)" srcSet={asset('about-mobile.webp')} width="800" height="1332" />
            <img src={asset('about-1.webp')} alt="Friends enjoying DRIP coffee outside the café" width="1200" height="676" loading="lazy" decoding="async" />
          </picture>
        </figure>
        <div className="about-photo-stack">
          <figure className="about-photo"><img src={asset('about-3.webp')} alt="A DRIP barista pouring fresh coffee" loading="lazy" decoding="async" /></figure>
          <figure className="about-photo"><img src={asset('store.webp')} alt="The DRIP café storefront" loading="lazy" decoding="async" /></figure>
        </div>
      </div>
    </section>
  );
}

function DrinkCard({ drink, index }) {
  return (
    <article className={`drink-card ${drink.category}`} style={{ '--card-index': index }}>
      <div className={`drink-image ${drink.color}`}><span className="drink-number">0{index + 1}</span><span className="drink-eyebrow">{drink.eyebrow}</span><img src={image(drink.image)} alt={drink.alt} loading="lazy" decoding="async" /></div>
      <div className="card-copy"><h3>{drink.name}</h3>{drink.options ? <ul className="card-options">{drink.options.map((option) => <li key={option}>{option}</li>)}</ul> : <p>{drink.description}</p>}</div>
    </article>
  );
}

function Menu() {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState('Iced Coffee-Salted Caramel');
  const [expandedDrink, setExpandedDrink] = useState(null);
  const filtered = useMemo(() => filter === 'all' ? drinks : drinks.filter((drink) => drink.category === filter), [filter]);
  const filters = [['all', 'All pours'], ['coffee', 'Coffee'], ['special', 'Seasonal'], ['comfort', 'Comfort']];
  const selected = menuItems.find((item) => item.id === selectedId) ?? filtered[0];
  const featuredFlavor = selected.flavor ?? selected.name;

  const changeFilter = (id) => {
    setFilter(id);
    const next = id === 'all' ? menuItems.find((item) => item.id === 'Iced Coffee-Salted Caramel') : menuItems.find((item) => item.category === id);
    setSelectedId(next.id);
    setExpandedDrink(null);
  };

  return (
    <>
      <section className="menu-section" id="menu">
        <div className="menu-showcase section-pad">
          <div className="menu-feature-copy">
            <p className="section-kicker section-kicker-light">02 — The drink list</p>
            <h2 className="section-title section-title-light">Pick your<br />perfect<br /><em>pour.</em></h2>
            <p className="section-subtitle section-subtitle-light">A DRIP for every mood, made your way.</p>
            <div className="selected-drink-copy" key={selected.id}>
              <strong>{featuredFlavor}</strong>
              <span>{selected.name}</span>
            </div>
          </div>

          <div className={`menu-hero-drink ${selected.color}`} key={selected.id}>
            <span className="menu-sun" aria-hidden="true" />
            <span className="menu-ghost-word" aria-hidden="true">DRIP</span>
            <img src={image(selected.image)} alt={selected.alt} loading="lazy" decoding="async" />
          </div>

          <div className="menu-picker" id="drink-options">
            <div className="menu-filters" aria-label="Filter drinks">
              {filters.map(([id, label]) => <button type="button" key={id} className={filter === id ? 'active' : ''} onClick={() => changeFilter(id)}>{label}</button>)}
            </div>
            <div className="menu-list" aria-live="polite">
              {filtered.map((drink) => {
                const expanded = expandedDrink === drink.name;
                const active = selected.name === drink.name;
                return (
                  <div className={`menu-list-item${expanded ? ' expanded' : ''}`} key={drink.name}>
                    <button
                      type="button"
                      className={`menu-row${active ? ' active' : ''}`}
                      aria-expanded={drink.options ? expanded : undefined}
                      onClick={() => drink.options ? setExpandedDrink(expanded ? null : drink.name) : setSelectedId(drink.name)}
                    >
                      <img src={image(drink.image)} alt="" loading="lazy" decoding="async" />
                      <strong>{drink.name}</strong>
                      <span className="menu-row-meta">
                        <small>{formatPrice(drink.price)}</small>
                        {drink.options && <b aria-hidden="true">{expanded ? '−' : '+'}</b>}
                      </span>
                    </button>
                    {drink.options && expanded && (
                      <div className="menu-flavors">
                        {drink.options.map((flavor) => {
                          const id = `${drink.name}-${flavor}`;
                          return <button type="button" className={selectedId === id ? 'active' : ''} key={flavor} onClick={() => setSelectedId(id)}><span>{flavor}</span><small>{formatPrice(drink.optionPrices[flavor])}</small></button>;
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="menu-picker-note">Sugar-free syrups available for hot and iced coffee.</p>
          </div>
        </div>
      </section>
      <section className="sweets-section section-pad" id="sweets">
        <div className="sweets-gallery-heading">
          <p className="section-kicker">03 — Sweets</p>
          <h3 className="section-title"><span>A little</span> something sweet.</h3>
          <div className="section-subtitle">Fresh treats made to pair with your favorite DRIP.</div>
        </div>
        <div className="sweets-gallery">
          {sweets.map(([name, file, price]) => <article className="sweets-gallery-card" key={name}><div><img src={image(file)} alt={name} loading="lazy" decoding="async" /></div><div className="sweet-card-copy"><h4>{name}</h4><p>{formatPrice(price)}</p></div></article>)}
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#top" aria-label="DRIP home">
            <img src={image('logo-green.webp')} alt="DRIP" width="1000" height="642" loading="lazy" decoding="async" />
          </a>
          <p>Bold coffee, made your way.<br />Pour good into every day.</p>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <a href="#story">About DRIP</a>
          <a href="#menu">Drinks</a>
          <a href="#sweets">Sweets</a>
        </div>
        <div className="footer-column">
          <strong>Contact</strong>
          <a href="mailto:hello@dripcoffee.com">hello@dripcoffee.com</a>
          <span>Mon–Fri, 8am–8pm</span>
        </div>
        <div className="footer-column">
          <strong>Find us</strong>
          <span>Your everyday coffee stop</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <div className="footer-bottom">
        <small>© 2026 DRIP Coffee.</small>
        <small>Made for your moment.</small>
      </div>
    </footer>
  );
}

function ClosingInvite() {
  return (
    <section className="closing-invite">
      <p>04 — Make time for yourself</p>
      <h2>Come in.<br />Take a breath.</h2>
    </section>
  );
}

export default function App() {
  return <><Header /><main><Hero /><Story /><Menu /><ClosingInvite /></main><Footer /></>;
}

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AREAS, CATEGORIES, COMPANIES, NOTICES, ORDERS, TIPS, USER } from './companies.js';
import { WORDS, count } from './words.js';
import { Icon } from './icons.jsx';
import mark from './mark.svg';
import './mai.css';

const DEMO = { phone: '+965 9999 9999', pass: 'mai2026' };
const PROMO = { code: 'MAI10', off: 0.1 };
const PAY = ['debitCard', 'creditCard', 'applePay', 'cashOnDelivery'];
const company = (id) => COMPANIES.find((c) => c.id === id);
const firstLetter = (name) => name.replace(/^(مياه|فلاتر|متجر) /, '').charAt(0);   // the companies are named after letters

export default function MAI() {
  const [lang, setLang] = useState(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [inside, setInside] = useState(false);
  const [tab, setTab] = useState('home');
  const [view, setView] = useState(null);          // null, company, cart, checkout or placed, over the tab
  const [open, setOpen] = useState(null);
  const [cat, setCat] = useState(null);
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [promo, setPromo] = useState({ text: '', on: false, bad: false });
  const [pay, setPay] = useState('debitCard');
  const [placed, setPlaced] = useState(null);
  const body = useRef(null);

  const t = WORDS[lang];
  const ar = lang === 'ar';
  const money = (n) => `${n.toFixed(3)} ${t.kd}`;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
  }, [lang, ar]);

  // each screen starts at its top, both inside the frame of a wide page and on a phone
  const screen = inside ? view || tab : 'login';
  useEffect(() => {
    const b = body.current;
    if (!b) return;
    b.scrollTop = 0;
    const top = b.closest('.app').getBoundingClientRect().top;
    if (top < 0) scrollTo(0, top + scrollY);
  }, [screen, open]);

  // the tour shows the home screen, so it signs the visitor in first
  useEffect(() => {
    const go = (e) => {
      if (!e.target.closest?.('[data-tour]')) return;
      flushSync(() => { setInside(true); setView(null); setTab('home'); setCat(null); setQuery(''); });
    };
    document.addEventListener('click', go, true);
    return () => document.removeEventListener('click', go, true);
  }, []);

  /* ---------- the cart ---------- */
  const add = (product, from) => setCart((prev) => {
    const there = prev.find((i) => i.product.id === product.id);
    return there ? prev.map((i) => (i === there ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { product, from, qty: 1 }];
  });
  const change = (id, by) => setCart((prev) => prev.map((i) => (i.product.id === id ? { ...i, qty: Math.max(1, i.qty + by) } : i)));
  const drop = (id) => setCart((prev) => prev.filter((i) => i.product.id !== id));
  const pieces = cart.reduce((s, i) => s + i.qty, 0);
  const sum = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const off = promo.on ? sum * PROMO.off : 0;
  const due = sum - off;

  const show = (c) => { setOpen(c); setView('company'); };
  const go = (id) => { setTab(id); setView(null); };
  const leave = () => { setInside(false); setCart([]); setPromo({ text: '', on: false, bad: false }); setCat(null); setQuery(''); go('home'); };
  const order = () => {
    setPlaced({ id: `ORD-${Math.floor(Math.random() * 9000 + 1000)}`, total: due, points: Math.floor(due * 10) });
    setView('placed');
  };
  const done = () => { setCart([]); setPromo({ text: '', on: false, bad: false }); go('home'); };

  /* ---------- parts that repeat ---------- */
  const head = (text, to) => (
    <div className="bar">
      <button type="button" className="round flip" onClick={to} aria-label={t.back}><Icon name="back" /></button>
      <h2>{text}</h2>
    </div>
  );
  const kindsRow = (kinds) => (
    <div className="pick" role="group" aria-label={t.categories}>
      <button type="button" aria-pressed={!cat} onClick={() => setCat(null)}>{t.all}</button>
      {kinds.map((c) => <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{t[c]}</button>)}
    </div>
  );
  const time = (c) => (c.days ? c.days[lang] : `${c.minutes} ${t.minutes}`);

  /* ---------- the screens ---------- */
  const home = () => {
    const q = query.trim().toLowerCase();
    const list = COMPANIES.filter((c) => (!q || c.name.ar.includes(q) || c.name.en.toLowerCase().includes(q)) && (!cat || c.products.some((p) => p.cat === cat)));
    const offers = COMPANIES.filter((c) => c.featured).map((c) => [c, c.products.find((p) => p.oldPrice)]).filter(([, p]) => p);
    return (
      <>
        <div className="hello">
          <p>{new Date().getHours() < 12 ? t.morning : t.evening}</p>
          <h2>{USER.name[lang]}</h2>
          <button type="button" className="round" onClick={() => setView('cart')} aria-label={`${t.cart}${ar ? '،' : ','} ${count(pieces, 'item', lang)}`}>
            <Icon name="cart" />{pieces > 0 && <b>{pieces}</b>}
          </button>
          <label className="search"><Icon name="search" size={20} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} /></label>
          <dl className="pair">
            <div><dt>{t.points}</dt><dd>{USER.points.toLocaleString('en')}</dd></div>
            <div><dt>{t.saved}</dt><dd>{money(USER.saved)}</dd></div>
          </dl>
        </div>
        <section className="cats">
          <h3>{t.categories}</h3>
          <div>
            {CATEGORIES.map((c) => (
              <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}><Icon name={c} size={28} /><span>{t[c]}</span></button>
            ))}
          </div>
        </section>
        {!q && !cat && (
          <section className="offers">
            <h3>{t.offers}</h3>
            <div>
              {offers.map(([c, p]) => (
                <button type="button" key={c.id} onClick={() => { setCat(null); show(c); }}>
                  <span className="who">{c.name[lang]}</span>
                  <span className="what">{p.name[lang]}</span>
                  <span className="now">{money(p.price)} <s>{p.oldPrice.toFixed(3)}</s></span>
                </button>
              ))}
            </div>
          </section>
        )}
        <section className="firms">
          <h3>{t.companies}</h3>
          {list.length === 0 && <p className="none">{t.none}</p>}
          <ul>{list.map((c) => <li key={c.id}>{firm(c)}</li>)}</ul>
        </section>
        {!q && !cat && (
          <>
            <section className="tip"><h3>{t.tip}</h3><p>{TIPS[new Date().getDate() % TIPS.length][lang]}</p></section>
            <section className="areas">
              <h3>{t.areas}</h3>
              <ul>{AREAS.map((a) => <li key={a.en}><b>{a[lang]}</b><span>{a.places[lang]}</span><em>{a.from} {t.to} {a.to} {t.minutes}</em></li>)}</ul>
            </section>
          </>
        )}
      </>
    );
  };

  const firm = (c) => (
    <button type="button" className="firm" onClick={() => show(c)}>
      <span className="letter" aria-hidden="true">{firstLetter(c.name[lang])}</span>
      <span className="nm">{c.name[lang]}</span>
      <span className="meta"><span className="rate"><Icon name="star" size={15} />{c.rating}</span><span>{time(c)}</span><span>{count(c.products.length, 'product', lang)}</span></span>
      <span className="flip go"><Icon name="back" size={18} /></span>
    </button>
  );

  const page = () => {
    const c = open;
    const kinds = CATEGORIES.filter((k) => c.products.some((p) => p.cat === k));
    const list = cat && kinds.includes(cat) ? c.products.filter((p) => p.cat === cat) : c.products;
    return (
      <>
        {head(c.name[lang], () => setView(null))}
        <p className="desc">{c.desc[lang]}</p>
        <dl className="facts">
          <div><dt>{t.rating}</dt><dd>{c.rating} <small>({c.reviews.toLocaleString('en')} {t.reviews})</small></dd></div>
          <div><dt>{t.delivery}</dt><dd>{time(c)}</dd></div>
          <div><dt>{t.minOrder}</dt><dd>{money(c.minOrder)}</dd></div>
          <div><dt>{t.call}</dt><dd dir="ltr">{c.phone}</dd></div>
          <div><dt>{t.hours}</dt><dd>{c.hours[lang]}</dd></div>
          {(c.areas || c.address) && <div><dt>{c.areas ? t.area : t.address}</dt><dd>{(c.areas || c.address)[lang]}</dd></div>}
          {c.certs.length > 0 && <div className="wide"><dt>{t.certs}</dt><dd>{c.certs.join(ar ? ' و' : ' and ')}</dd></div>}
        </dl>
        {kindsRow(kinds)}
        <ul className="goods">
          {list.map((p) => (
            <li key={p.id}>
              <span className="pic"><Icon name={p.cat} size={30} /></span>
              <span className="nm">{p.name[lang]}</span>
              {(p.desc || p.badge) && <span className="sub">{p.badge && <b>{t[p.badge]}</b>} {p.desc?.[lang]}</span>}
              <span className="price">{money(p.price)} {p.oldPrice && <s>{p.oldPrice.toFixed(3)}</s>}</span>
              <button type="button" className="round fill" onClick={() => add(p, c)} aria-label={`${t.add}: ${p.name[lang]}`}><Icon name="plus" size={20} /></button>
            </li>
          ))}
        </ul>
      </>
    );
  };

  const basket = () => (
    <>
      {head(t.cart, () => setView(open ? 'company' : null))}
      {cart.length === 0 ? (
        <div className="void"><Icon name="cart" size={44} /><p>{t.empty}</p><button type="button" className="btn" onClick={() => go('companies')}>{t.browse}</button></div>
      ) : (
        <>
          <ul className="lines">
            {cart.map((i) => (
              <li key={i.product.id}>
                <span className="nm">{i.product.name[lang]}</span>
                <span className="sub">{i.from.name[lang]}</span>
                <span className="price">{money(i.product.price * i.qty)}</span>
                <span className="qty">
                  <button type="button" onClick={() => change(i.product.id, -1)} aria-label={t.less}><Icon name="minus" size={18} /></button>
                  <b>{i.qty}</b>
                  <button type="button" onClick={() => change(i.product.id, 1)} aria-label={t.more}><Icon name="plus" size={18} /></button>
                </span>
                <button type="button" className="text" onClick={() => drop(i.product.id)}>{t.remove}</button>
              </li>
            ))}
          </ul>
          <form className="promo" onSubmit={(e) => { e.preventDefault(); const on = promo.text.trim().toUpperCase() === PROMO.code; setPromo({ ...promo, on, bad: !on }); }}>
            <label htmlFor="promo">{t.promo}</label>
            <input id="promo" value={promo.text} dir="ltr" onChange={(e) => setPromo({ ...promo, text: e.target.value, bad: false })} />
            <button type="submit" className="btn line">{t.apply}</button>
            {promo.on && <p className="ok">{t.promoOn}</p>}
            {promo.bad && <p className="no" role="alert">{t.promoBad}</p>}
          </form>
        </>
      )}
    </>
  );

  const pays = () => (
    <>
      {head(t.checkout, () => setView('cart'))}
      <section className="box"><h3>{t.deliverTo}</h3><p>{USER.address[lang]}</p></section>
      <fieldset className="box pay">
        <legend>{t.payBy}</legend>
        {PAY.map((id) => <label key={id}><input type="radio" name="pay" checked={pay === id} onChange={() => setPay(id)} /><Icon name={id} /><span>{t[id]}</span></label>)}
      </fieldset>
      <section className="box">
        <h3>{t.summary}</h3>
        <dl className="sum">
          {cart.map((i) => <div key={i.product.id}><dt>{i.product.name[lang]} <b dir="ltr">×{i.qty}</b></dt><dd>{money(i.product.price * i.qty)}</dd></div>)}
          <div><dt>{t.delivery}</dt><dd>{t.free}</dd></div>
          {promo.on && <div><dt>{t.discount}</dt><dd><span dir="ltr">-{off.toFixed(3)}</span> {t.kd}</dd></div>}
          <div className="all"><dt>{t.total}</dt><dd>{money(due)}</dd></div>
        </dl>
        <p className="earn">{t.earn} {count(Math.floor(due * 10), 'point', lang)}</p>
      </section>
    </>
  );

  const thanks = () => (
    <div className="void good">
      <span className="tick"><Icon name="check" size={34} /></span>
      <h2>{t.placed}</h2>
      <p>{t.placedP}</p>
      <dl className="sum">
        <div><dt>{t.orderNo}</dt><dd dir="ltr">{placed.id}</dd></div>
        <div><dt>{t.total}</dt><dd>{money(placed.total)}</dd></div>
        <div><dt>{t.points}</dt><dd>{count(placed.points, 'point', lang)}</dd></div>
      </dl>
      <button type="button" className="btn" onClick={done}>{t.toHome}</button>
    </div>
  );

  const orders = () => (
    <>
      <h2 className="only">{t.orders}</h2>
      <ul className="past">
        {ORDERS.map((o) => (
          <li key={o.id}>
            <span className="nm">{company(o.company).name[lang]}</span>
            <span className={`state ${o.status}`}>{t[o.status]}</span>
            <span className="sub"><span dir="ltr">{o.id}</span>{ar ? '، ' : ', '}{count(o.items, 'item', lang)}{ar ? '، ' : ', '}{money(o.total)}</span>
            {o.status !== 'delivered' && <ol className="way">{t.steps.map((s, i) => <li key={s} className={i < o.step ? 'on' : ''}>{s}</li>)}</ol>}
          </li>
        ))}
      </ul>
    </>
  );

  const me = () => (
    <>
      <div className="me"><h2>{USER.name[lang]}</h2><p>{t.silver}</p></div>
      <dl className="facts">
        <div><dt>{t.points}</dt><dd>{USER.points.toLocaleString('en')}</dd></div>
        <div><dt>{t.orders}</dt><dd>{USER.totalOrders}</dd></div>
        <div><dt>{t.saved}</dt><dd>{money(USER.saved)}</dd></div>
        <div className="wide"><dt>{t.address}</dt><dd>{USER.address[lang]}</dd></div>
      </dl>
      <div className="level"><progress max={USER.nextLevel} value={USER.points} aria-label={t.points} /><p>{t.toNext} {count(USER.nextLevel, 'point', lang)}</p></div>
      <section className="news"><h3>{t.notices}</h3><ul>{NOTICES.map((n) => <li key={n.id}><Icon name={n.icon} /><b>{n.title[lang]}</b><span>{n.body[lang]}</span><time>{n.time[lang]}</time></li>)}</ul></section>
      <div className="acts">
        <button type="button" className="btn line" onClick={() => setLang(ar ? 'en' : 'ar')}>{t.other}</button>
        <button type="button" className="btn line" onClick={leave}>{t.out}</button>
      </div>
    </>
  );

  const SCREEN = { home, companies: () => <><h2 className="only">{t.companies}</h2><ul className="firms">{COMPANIES.map((c) => <li key={c.id}>{firm(c)}</li>)}</ul></>, orders, profile: me, company: page, cart: basket, checkout: pays, placed: thanks };
  const next = view === 'cart' && cart.length ? [t.checkout, () => setView('checkout')] : view === 'checkout' ? [t.place, order] : null;

  return (
    <>
      <header className="site">
        <a className="brand" href="./"><img src={mark} width="40" height="40" alt="" /><span>{t.name}</span></a>
        <nav aria-label={ar ? 'روابط' : 'Links'}>
          <a href="about/">{t.about}</a>
          <button type="button" data-tour="">{t.tour}</button>
          <a className="far" href="https://github.com/SiteQ8/MAI">{t.code}</a>
          <button type="button" className="lang" lang={ar ? 'en' : 'ar'} onClick={() => setLang(ar ? 'en' : 'ar')}>{t.other}</button>
        </nav>
      </header>
      <main>
        <section className="intro">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <p className="sample">{t.sample}</p>
          <div className="try"><h2>{t.tryH}</h2><ol>{t.tryIt.map((x) => <li key={x}>{x}</li>)}</ol></div>
        </section>
        <div className="app">
          <div className="scroll" ref={body}>
            {inside ? <div className={`v v-${screen}`}>{SCREEN[screen]()}</div> : <Login t={t} enter={() => setInside(true)} />}
          </div>
          {inside && view !== 'placed' && (
            <div className="dock">
              {next ? (
                <button type="button" className="btn wide" onClick={next[1]}><span>{next[0]}</span><b>{money(due)}</b></button>
              ) : (
                <>
                  {pieces > 0 && view !== 'cart' && (tab === 'home' || tab === 'companies') && <button type="button" className="btn wide" onClick={() => setView('cart')}><span>{t.cart}: {count(pieces, 'item', lang)}</span><b>{money(sum)}</b></button>}
                  <nav className="tabs" aria-label={ar ? 'شاشات التطبيق' : 'Screens of the app'}>
                    {[['home', 'home'], ['companies', 'shops'], ['orders', 'list'], ['profile', 'user']].map(([id, icon]) => (
                      <button type="button" key={id} aria-current={tab === id ? 'page' : undefined} onClick={() => { setOpen(null); setCat(null); go(id); }}><Icon name={icon} /><span>{t[id]}</span></button>
                    ))}
                  </nav>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

function Login({ t, enter }) {
  const [phone, setPhone] = useState(DEMO.phone);
  const [pass, setPass] = useState(DEMO.pass);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const send = (e) => {
    e.preventDefault();
    const p = phone.replace(/\s/g, '');
    if (!p || !pass) return setError('needBoth');
    const ok = (p === DEMO.phone.replace(/\s/g, '') && pass === DEMO.pass) || (p === 'demo' && pass === 'demo');
    if (!ok) return setError('wrong');
    setError(''); setBusy(true);
    setTimeout(enter, 500);
  };
  return (
    <form className="login" onSubmit={send}>
      <img src={mark} width="72" height="72" alt="" />
      <h2>{t.signIn}</h2>
      <label>{t.phone}<input value={phone} dir="ltr" autoComplete="off" onChange={(e) => { setPhone(e.target.value); setError(''); }} /></label>
      <label>{t.password}<input type="password" value={pass} dir="ltr" autoComplete="off" onChange={(e) => { setPass(e.target.value); setError(''); }} /></label>
      {error && <p className="no" role="alert">{t[error]}</p>}
      <button type="submit" className="btn" disabled={busy}>{busy ? t.entering : t.enter}</button>
      <p className="hint">{t.hint}</p>
    </form>
  );
}

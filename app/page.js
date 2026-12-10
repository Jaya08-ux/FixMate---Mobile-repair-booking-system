import Link from "next/link";

const steps = [
  ["01", "Tell us what’s wrong", "Choose your device and describe the issue in a few clicks."],
  ["02", "Pick a time that works", "Select a convenient date and repair drop-off time."],
  ["03", "Track your repair", "See every update from booking to ready for pickup."],
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR PHONE, BACK IN ACTION</span>
          <h1>Broken phone?<br /><span>We’ve got you.</span></h1>
          <p className="hero-intro">Expert repairs, honest updates, and zero guesswork. Book a repair in minutes and get back to what matters.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/client/book">Book a repair <span>↗</span></Link>
            <Link className="button button-quiet" href="/client/dashboard">Track a repair <span>→</span></Link>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>4.9 out of 5</strong><small>from 2,400+ happy customers</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="phone-card"><div className="phone-camera" /><div className="phone-screen"><div className="phone-topline"><span>FIXMATE</span><span>•••</span></div><div className="phone-spark">✳</div><div className="screen-label">GOOD AS<br />NEW.</div><div className="screen-caption">Care that keeps you connected.</div><div className="screen-button">REPAIR COMPLETE <span>✓</span></div></div></div>
          <div className="float-card float-top"><span className="float-icon mint">✓</span><div><strong>Repair complete</strong><small>Ready for pickup</small></div></div>
          <div className="float-card float-bottom"><span className="float-icon peach">⌁</span><div><strong>Free diagnostics</strong><small>Know before we fix</small></div></div>
          <div className="hero-sticker">✦<br /><small>LOCAL<br />EXPERTS</small></div>
        </div>
      </section>
      <section className="trust-strip"><div className="wrap trust-inner"><span>REPAIRS YOU CAN FEEL GOOD ABOUT</span><div><b>◈</b> Certified technicians</div><div><b>◉</b> 90-day warranty</div><div><b>↗</b> No surprise fees</div></div></section>
      <section className="repair-showcase wrap"><div className="showcase-copy"><span className="eyebrow">CARE IN EVERY DETAIL</span><h2>Real people.<br/><em>Careful repairs.</em></h2><p>From a cracked screen to a battery that won’t last, our repair team treats every device like their own.</p><div className="showcase-points"><span>✓ Clear updates at every step</span><span>✓ Skilled phone repair technicians</span><span>✓ Your repair history in one place</span></div><Link className="button button-primary" href="/client/book">Meet your repair journey <span>↗</span></Link></div><div className="showcase-images"><figure className="showcase-photo showcase-main"><img src="https://images.unsplash.com/photo-1539331586018-346b53b2aaa4?auto=format&fit=crop&w=1200&q=85" alt="Technician carefully repairing a smartphone"/><figcaption>Precision repairs, handled with care</figcaption></figure><figure className="showcase-photo showcase-detail"><img src="https://images.unsplash.com/photo-1746005718007-2cc042848478?auto=format&fit=crop&w=800&q=85" alt="Smartphone components laid out during repair"/></figure><div className="showcase-stamp"><b>FIX</b><span>GOOD<br/>AS NEW</span></div></div></section>
      <section className="service-gallery wrap"><div className="section-heading"><div><span className="eyebrow">SMALL FIX, BIG RELIEF</span><h2>Repairs for the <em>everyday.</em></h2></div><Link className="gallery-link" href="/client/book">See all repair options <span>↗</span></Link></div><div className="service-gallery-grid"><Link href="/client/book" className="service-photo-card"><img src="https://images.unsplash.com/photo-1731391747600-4d0f478b2184?auto=format&fit=crop&w=1000&q=85" alt="Cracked smartphone screen ready for repair"/><span className="service-photo-shade"/><span className="service-photo-content"><small>01 / DISPLAY</small><strong>Screen repairs</strong><i>Book a fix ↗</i></span></Link><Link href="/client/book" className="service-photo-card"><img src="https://images.unsplash.com/photo-1746005718007-2cc042848478?auto=format&fit=crop&w=1000&q=85" alt="Phone opened for detailed component repair"/><span className="service-photo-shade"/><span className="service-photo-content"><small>02 / HARDWARE</small><strong>Battery & device care</strong><i>Book a fix ↗</i></span></Link><article className="service-promise-card"><span className="promise-orbit">✳</span><small>THE FIXMATE PROMISE</small><h3>Good care.<br/>Clear updates.</h3><p>Follow your repair from drop-off to ready for pickup, all in your dashboard.</p><Link href="/client/dashboard">Track a repair <span>→</span></Link></article></div></section>
      <section className="steps-section wrap"><div className="section-heading"><div><span className="eyebrow">A BETTER WAY TO REPAIR</span><h2>From cracked to <em>connected.</em></h2></div><p>We make the frustrating part feel simple. Here’s how FixMate gets your device back on track.</p></div><div className="steps-grid">{steps.map(([number, title, description]) => <article className="step-card" key={number}><span className="step-number">{number}</span><span className="step-arrow">↗</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="bottom-cta wrap"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Let’s fix that.</h2></div><Link className="button button-light" href="/client/book">Start a booking <span>↗</span></Link></section>
      <footer className="site-footer wrap"><span>© 2026 FIXMATE</span><span>Repairs made refreshingly simple.</span><Link href="/admin/dashboard">Admin demo →</Link></footer>
    </div>
  );
}

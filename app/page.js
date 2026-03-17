'use client'

import { useEffect, useState } from 'react'
import ChatWidget from './ChatWidget'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })

    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el))

    document.querySelectorAll('.feature-grid .feature-card, .lifestyle-grid .lifestyle-card, .testimonial-grid .testimonial-card, .timeline-item').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`
    })

    const handleScroll = () => {
      const navbar = document.getElementById('navbar')
      if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50)
      }
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqData = [
    {
      q: "Does the 4-hour claim actually hold up?",
      a: "Yes. It was tested in a BSL-3 certified lab at Arizona State University against live SARS-CoV-2 virus. The product maintained killing efficacy at both 1-hour and 4-hour marks. A separate clinical study (n=24, ASTM E2752 protocol) showed a 3.75 log\u2081\u2080 bacterial reduction at 4 hours \u2014 vs. 0.32 for the alcohol comparator. P-value < .001."
    },
    {
      q: "How is this different from alcohol sanitizer?",
      a: "Alcohol sanitizer evaporates in seconds and provides zero residual protection. Covexall uses copper-infused microplatelets that bond to your skin and physically destroy germs for up to 4 hours. It\u2019s water-based, moisturizing, non-toxic, and non-flammable. It\u2019s not an incremental improvement \u2014 it\u2019s a fundamentally different technology."
    },
    {
      q: "Does it feel weird on your hands?",
      a: "No. It goes on like a light lotion, dries in about 30 seconds, and leaves your hands feeling soft. No sticky or greasy residue. You won\u2019t notice it\u2019s there \u2014 but pathogens will."
    },
    {
      q: "Can I bring it on a plane?",
      a: "Yes. Covexall is water-based and non-flammable \u2014 no special handling required. The 1 oz pump is under the TSA liquid limit for carry-on bags."
    },
    {
      q: "Is it FDA approved?",
      a: "Covexall has received FDA clearance with National Drug Codes (NDC). The active ingredient (Benzalkonium Chloride) is FDA-recommended for sanitizing purposes."
    },
    {
      q: "What germs does it actually kill?",
      a: "Independent lab testing confirmed complete kill against 11 bacterial species (including MRSA, C. diff, C. diff spores, and E. coli) and SARS-CoV-2 (COVID-19). Full data is available in our published whitepaper."
    },
    {
      q: "How many uses per bottle?",
      a: "The 1 oz airless pump provides approximately 30 applications \u2014 each lasting up to 4 hours of protection. That\u2019s roughly 120 hours of protection per bottle."
    }
  ]

  return (
    <>
      {/* NAVIGATION */}
      <nav className="nav" id="navbar">
        <div className="nav-inner">
          <a href="#" className="nav-logo">COVEXALL</a>
          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li><a href="#protection" onClick={() => setMobileMenuOpen(false)}>4-Hour Protection</a></li>
            <li><a href="#science" onClick={() => setMobileMenuOpen(false)}>How It Works</a></li>
            <li><a href="#lifestyle" onClick={() => setMobileMenuOpen(false)}>Your Day, Covered</a></li>
            <li><a href="#reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</a></li>
            <li><a href="#shop" onClick={() => setMobileMenuOpen(false)}>Shop</a></li>
          </ul>
          <a href="#shop" className="nav-cta">Get Covexall</a>
          <button className="nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-inner">
          <div className="hero-content fade-in">
            <h1>One Pump. Four Hours.<br /><span className="accent">You&apos;re Covered.</span></h1>
            <p className="hero-sub">The gym. The subway. The office. The flight. You touch a hundred surfaces before noon. Covexall&apos;s patented microplatelet technology kills 99.9% of pathogens on contact &mdash; and keeps killing for 4 hours straight. No alcohol. No reapplying. No dry hands.</p>
            <div className="hero-buttons">
              <a href="#shop" className="btn-primary">Shop Now</a>
              <a href="#science" className="btn-ghost">See the Science</a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="num">4 HRS</div>
                <div className="label">Continuous active protection</div>
              </div>
              <div className="hero-stat">
                <div className="num">99.9%</div>
                <div className="label">Pathogen kill rate</div>
              </div>
              <div className="hero-stat">
                <div className="num">0%</div>
                <div className="label">Alcohol content</div>
              </div>
            </div>
          </div>
          <div className="hero-image fade-in-right">
            <img src="/product.png" alt="Covexall 1oz pump product bottle and box" loading="eager" />
          </div>
        </div>
      </section>

      {/* DAILY BATTLEFIELD */}
      <section className="section section-alt" id="protection">
        <div className="container">
          <div className="fade-in" style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span className="section-label">A Day With Covexall</span>
          </div>
          <h2 className="section-title fade-in" style={{ textAlign: 'center', margin: '0 auto 1.5rem' }}>
            Your Hands Touch 300+ Surfaces a Day.<br />Alcohol Sanitizer Protects You for <span style={{ color: 'var(--red-muted)' }}>30 Seconds.</span>
          </h2>

          <div className="timeline">
            {[
              { time: '7:00 AM', title: 'One Pump', text: 'You apply Covexall before leaving home. It dries in 30 seconds. You barely notice it. Your protection is now active.' },
              { time: '7:30 AM', title: 'The Commute', text: 'Subway pole, bus handrail, rideshare door handle. Every surface, neutralized on contact. Your hands are still protected.' },
              { time: '9:00 AM', title: 'The Office', text: 'Shared keyboard, door handles, conference room chairs, the communal coffee machine. Two hours in, still fully active.' },
              { time: '12:00 PM', title: 'Lunch', text: "Four hours after application. You\u2019ve shaken three hands, touched two elevator buttons, and opened a dozen doors. Still protected. Reapply after lunch and you\u2019re covered until evening." },
              { time: '6:00 PM', title: 'The Gym', text: "Dumbbells, cable handles, benches, mats \u2014 every surface in the gym is a petri dish. One pump before your workout, and you\u2019re covered through your last set." }
            ].map((item, i) => (
              <div className="timeline-item fade-in" key={i}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-time">{item.time}</div>
                  <div className="timeline-title">{item.title}</div>
                  <p className="timeline-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="section" id="comparison">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label fade-in">The Upgrade</span>
            <h2 className="section-title fade-in" style={{ margin: '0 auto 1rem' }}>Why Not Alcohol?</h2>
          </div>
          <div className="comparison-grid">
            <div className="compare-card compare-bad fade-in-left">
              <h3 style={{ color: 'var(--red-muted)' }}>Alcohol Sanitizer</h3>
              <p className="subtitle">&ldquo;The Illusion of Protection&rdquo;</p>
              <ul className="compare-list">
                <li><span className="icon-x">&times;</span> Evaporates in under 60 seconds</li>
                <li><span className="icon-x">&times;</span> Zero residual protection after drying</li>
                <li><span className="icon-x">&times;</span> Dries and cracks skin with repeated use</li>
                <li><span className="icon-x">&times;</span> Burns on cuts, scrapes, hangnails</li>
                <li><span className="icon-x">&times;</span> Flammable (60-90% alcohol concentration)</li>
                <li><span className="icon-x">&times;</span> Bacteria are developing alcohol tolerance</li>
                <li><span className="icon-x">&times;</span> Requires reapplication every time</li>
              </ul>
            </div>
            <div className="compare-card compare-good fade-in-right">
              <h3 style={{ color: 'var(--accent-dark)' }}>Covexall</h3>
              <p className="subtitle">&ldquo;The Upgrade&rdquo;</p>
              <ul className="compare-list">
                <li><span className="icon-check">&#10003;</span> Active protection for 4+ continuous hours</li>
                <li><span className="icon-check">&#10003;</span> Microplatelets bond to skin and keep destroying pathogens</li>
                <li><span className="icon-check">&#10003;</span> Water-based &mdash; moisturizes instead of drying</li>
                <li><span className="icon-check">&#10003;</span> Painless, hypoallergenic, non-toxic</li>
                <li><span className="icon-check">&#10003;</span> Non-flammable, travel-friendly</li>
                <li><span className="icon-check">&#10003;</span> Novel mechanism &mdash; pathogens can&apos;t develop resistance</li>
                <li><span className="icon-check">&#10003;</span> One pump. Done. Move on with your day.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* THE SCIENCE */}
      <section className="section section-alt" id="science">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label fade-in">The Science</span>
            <h2 className="section-title fade-in" style={{ margin: '0 auto 1rem' }}>How Covexall Actually Works</h2>
            <p className="section-desc fade-in" style={{ margin: '0 auto' }}>Not marketing claims. Published, peer-reviewable data from a BSL-3 certified lab.</p>
          </div>
          <div className="feature-grid">
            <div className="feature-card fade-in">
              <div className="feature-icon">&#128737;</div>
              <h3>Microscopic Body Armor</h3>
              <p>Copper-infused magnesium hydroxide microplatelets &mdash; nano-scale discs that bond to your skin surface. They physically destroy pathogen membranes on contact through a mechanical/chemical mechanism. The platelet survives the encounter and keeps killing.</p>
            </div>
            <div className="feature-card fade-in">
              <div className="feature-icon">&#9889;</div>
              <h3>Triple Threat Formula</h3>
              <p>Three active kill mechanisms in one formula: reactive hydroxyl groups on the microplatelet surface, copper ions that rupture cell walls and destroy genetic material, and benzalkonium chloride that disrupts pathogen membranes. Working together, they achieve what alcohol alone can&apos;t.</p>
            </div>
            <div className="feature-card fade-in">
              <div className="feature-icon">&#128300;</div>
              <h3>Lab-Proven, Not Marketing-Proven</h3>
              <p>Tested in a BSL-3 certified facility at Arizona State University. 99.9% kill rate against SARS-CoV-2 at 4+ hours. Complete kill of 11 bacterial species including C. diff spores at 30 seconds. Published comparison study showed P &lt; .001 vs. ethanol at every time point.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIFESTYLE USE CASES */}
      <section className="section" id="lifestyle">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label fade-in">Your Day, Covered</span>
            <h2 className="section-title fade-in" style={{ margin: '0 auto 1rem' }}>One Pump Covers Every Scene</h2>
          </div>
          <div className="lifestyle-grid">
            {[
              { img: '/lifestyle-gym.png', alt: 'Person gripping dumbbell at gym', title: 'Rep After Rep, Germ-Free', text: 'One pump before your workout. Every barbell, dumbbell, and cable handle \u2014 covered.' },
              { img: '/lifestyle-commute.png', alt: 'Commuter holding subway pole', title: 'Poles, Rails, Handles. Neutralized.', text: "The morning commute is a microbial minefield. One pump before you grab the rail and you\u2019re set." },
              { img: '/lifestyle-travel.png', alt: 'Traveler at airport gate', title: 'TSA Tray to Tray Table', text: 'Airports are the worst. One pump at security carries you through boarding, the flight, and baggage claim.' },
              { img: '/lifestyle-office.png', alt: 'Person at shared office desk', title: 'Shared Spaces, Unshared Germs', text: 'Hot desks, shared keyboards, meeting room doors. Apply once in the morning, stay protected until lunch.' },
              { img: '/lifestyle-gym.png', alt: 'Campus study session', title: 'Lecture Halls to Late Nights', text: 'Shared desks, library computers, dining halls, dorm bathrooms. One pump covers a 4-hour study session.' },
              { img: '/lifestyle-commute.png', alt: 'Night out scene', title: 'Bars, Clubs, Concerts', text: 'High-touch, high-density environments. One pump before you walk in \u2014 cover handshakes, doors, surfaces, everything.' }
            ].map((card, i) => (
              <div className="lifestyle-card fade-in" key={i}>
                <img src={card.img} alt={card.alt} loading="lazy" />
                <div className="lifestyle-overlay">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="section section-alt" id="product">
        <div className="container">
          <div className="product-section">
            <div className="product-image fade-in-left">
              <img src="/product.png" alt="Covexall 1oz airless pump bottle and box" loading="lazy" />
            </div>
            <div className="fade-in-right">
              <span className="section-label">Product</span>
              <h2 className="section-title">Pocket-Sized. Lab-Tested. Built Different.</h2>

              <div className="product-label">Covexall 1 oz Airless Pump</div>
              <ul className="product-specs">
                <li><span className="spec-icon">&#10003;</span> Fits in a pocket, gym bag, backpack, purse, or carry-on</li>
                <li><span className="spec-icon">&#10003;</span> ~30 pumps per bottle</li>
                <li><span className="spec-icon">&#10003;</span> One pump = 4 hours of protection</li>
                <li><span className="spec-icon">&#10003;</span> Dries in 30 seconds, no sticky residue</li>
                <li><span className="spec-icon">&#10003;</span> Pleasant scent, leaves skin soft</li>
                <li><span className="spec-icon">&#10003;</span> Non-flammable &mdash; TSA-friendly</li>
              </ul>

              <div className="product-label" style={{ marginTop: '1.5rem' }}>Covexall 4 oz Squeeze Bottle</div>
              <ul className="product-specs">
                <li><span className="spec-icon">&#10003;</span> Keep at your desk, in the car, or on the nightstand</li>
                <li><span className="spec-icon">&#10003;</span> Ideal for daily home use</li>
                <li><span className="spec-icon">&#10003;</span> Same formula, same 4-hour protection</li>
              </ul>

              <a href="#shop" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>Shop Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section" id="reviews">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label fade-in">Reviews</span>
            <h2 className="section-title fade-in" style={{ margin: '0 auto 1rem' }}>What People Are Saying</h2>
          </div>
          <div className="testimonial-grid">
            {[
              { text: "I apply this before every gym session and I'm done worrying about touching every surface. Doesn't dry out my hands like Purell does either.", author: 'Marcus T.' },
              { text: "Flight attendant here. This has been a game changer for work. One application lasts my whole service. My hands don't crack anymore.", author: 'Lauren S.' },
              { text: "I was skeptical about the 4-hour claim but looked up the ASU study. The data is legit. Switched from alcohol sanitizer and never going back.", author: 'David K.' },
              { text: "Keep one in my work bag, one in my gym bag. The 1 oz pump is the perfect size and the product actually feels good on your skin.", author: 'Aisha P.' }
            ].map((review, i) => (
              <div className="testimonial-card fade-in" key={i}>
                <div className="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="testimonial-text">&ldquo;{review.text}&rdquo;</p>
                <div className="testimonial-author">{review.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="shop">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="fade-in">Stop Reapplying.<br /><span style={{ color: 'var(--accent)' }}>Start Living.</span></h2>
          <p className="fade-in">4 hours of protection. Zero alcohol. One pump and you&apos;re done.</p>
          <div className="cta-buttons fade-in">
            <a href="#" className="btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>Get Covexall</a>
            <a href="#" className="btn-ghost">Follow Us on TikTok</a>
          </div>
          <p className="cta-note fade-in">Free shipping on orders over $25</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label fade-in">FAQ</span>
            <h2 className="section-title fade-in" style={{ margin: '0 auto' }}>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqData.map((faq, i) => (
              <div className={`faq-item fade-in ${openFaq === i ? 'active' : ''}`} key={i}>
                <button className="faq-question" onClick={() => toggleFaq(i)}>
                  {faq.q}
                  <span className="faq-chevron">&#9660;</span>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">COVEXALL</div>
            <p>4 Hours of Protection. Zero Alcohol.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Impact Diversity Solutions, Inc.</p>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><a href="#">1 oz Pump</a></li>
              <li><a href="#">4 oz Bottle</a></li>
              <li><a href="#">TikTok Shop</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Learn</h4>
            <ul>
              <li><a href="#science">How It Works</a></li>
              <li><a href="#science">The Science</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#">For Businesses</a></li>
              <li><a href="#">For Healthcare</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="mailto:cbrown@impactdiversity.com">cbrown@impactdiversity.com</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Impact Diversity Solutions, Inc. All Rights Reserved.</p>
          <div className="footer-badges">
            <span>FDA Cleared</span>
            <span>&bull;</span>
            <span>Made in USA</span>
            <span>&bull;</span>
            <span>Veteran-Owned</span>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </>
  )
}

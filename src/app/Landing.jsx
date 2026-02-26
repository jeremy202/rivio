import React, { useEffect, useRef } from 'react'
import RivioLogo from '../components/RivioLogo'
import styles from './Landing.module.css'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export default function Landing({ onShowApp, onNavTo }) {
  useReveal()

  return (
    <div className={styles.landing}>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroGrid} />
        <div className={styles.orb1} />
        <div className={styles.orb2} />

        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              Now in open beta
            </div>

            <h1 className={styles.heroTitle}>
              Upload once,<br />
              rig <em>instantly.</em>
            </h1>

            <p className={styles.heroSub}>
              Drop a character sheet. Rivio's AI deconstructs it into production-ready, 
              layered SVG parts — joints mapped, pivots set, hierarchy built — 
              ready for Rive or After Effects.
            </p>

            <div className={styles.heroActions}>
              <button className={styles.btnPrimary} onClick={onShowApp}>
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2v10M5 5l4-3 4 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="13" width="14" height="3" rx="1.5" fill="white"/>
                </svg>
                Try with your character
              </button>
              <button className={styles.btnSecondary} onClick={() => onNavTo('how')}>
                See how it works →
              </button>
            </div>

            <div className={styles.heroStats}>
              <div><div className={styles.statVal}>12×</div><div className={styles.statLabel}>Faster prep</div></div>
              <div><div className={styles.statVal}>24+</div><div className={styles.statLabel}>Auto layers</div></div>
              <div><div className={styles.statVal}>100%</div><div className={styles.statLabel}>Rig-ready</div></div>
            </div>
          </div>

          {/* Mini app mock */}
          <div className={styles.heroVisual}>
            <div className={`${styles.floatTag} ${styles.floatTag1}`}>✦ 12 parts detected</div>
            <div className={`${styles.floatTag} ${styles.floatTag2}`}>→ Rive export ready</div>
            <div className={`${styles.floatTag} ${styles.floatTag3}`}>◉ 18 joints mapped</div>

            <div className={styles.mockWindow}>
              <div className={styles.mockBar}>
                <span className={styles.dot} style={{background:'#ff5f56'}} />
                <span className={styles.dot} style={{background:'#ffbd2e'}} />
                <span className={styles.dot} style={{background:'#27c93f'}} />
                <span className={styles.mockTitle}>Extracted Assets — 12 / 12 Rendered</span>
              </div>
              <div className={styles.mockGrid}>
                {[
                  { name: 'Head', pivot: 'bottom-center', color: '#9B6E4C' },
                  { name: 'Hat', pivot: 'bottom-center', color: '#a0b0ae' },
                  { name: 'Torso', pivot: 'center-bottom', color: '#f2f0ee' },
                  { name: 'R_Upper_Arm', pivot: 'top-center', color: '#f0eeed' },
                ].map((p, i) => (
                  <div key={p.name} className={styles.mockCard} style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className={styles.mockThumb} style={{ background: `${p.color}22` }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: p.color, opacity: .7 }} />
                    </div>
                    <div className={styles.mockLabel}>{p.name}</div>
                    <div className={styles.mockPivot}>
                      <span className={styles.pivotDot} />{p.pivot}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className={styles.marqueeSection}>
        <div className={styles.marqueeTrack}>
          {[...Array(2)].map((_, r) =>
            ['Auto Joint Detection','Rive Export','After Effects Ready','Pivot Point Mapping',
             'Anatomy Hierarchy','SVG Layer Output','Prop Detection','T-Pose Optimised',
             'Multi-View Support','Batch Processing'].map(t => (
              <div key={`${r}-${t}`} className={styles.marqueeItem}>{t}</div>
            ))
          )}
        </div>
      </div>

      {/* ── LOGOS ── */}
      <div className={styles.logosStrip}>
        <span className={styles.logosLabel}>Compatible with</span>
        {['Rive','Adobe After Effects','Spine 2D','DragonBones','Figma','Lottie'].map(l => (
          <span key={l} className={styles.logoPill}>{l}</span>
        ))}
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className={styles.section} id="how">
        <div className={styles.sectionInner}>
          <div className={`${styles.sectionTag} reveal`}>How It Works</div>
          <h2 className={`${styles.sectionTitle} reveal reveal-d1`}>
            Three steps from sheet<br />to <em>animation-ready.</em>
          </h2>
          <p className={`${styles.sectionSub} reveal reveal-d2`}>
            No manual tracing. No slicing. No tedious prep work. Just upload and animate.
          </p>

          <div className={`${styles.steps} reveal reveal-d2`}>
            <div className={styles.step}>
              <div className={styles.stepNum}>01</div>
              <div className={styles.stepIcon} style={{background:'rgba(255,77,77,.1)'}}>
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                  <path d="M14 3v14M9 8l5-5 5 5" stroke="#ff4d4d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="4" y="18" width="20" height="6" rx="2" stroke="#ff4d4d" strokeWidth="1.6"/>
                </svg>
              </div>
              <h3>Upload character sheet</h3>
              <p>Drop any JPEG or PNG — turnaround views, T-pose, or multi-angle spreads. Rivio handles them all.</p>
              <div className={styles.stepConnector}>→</div>
            </div>

            <div className={styles.step}>
              <div className={styles.stepNum}>02</div>
              <div className={styles.stepIcon} style={{background:'rgba(112,96,232,.1)'}}>
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                  <rect x="3" y="3" width="22" height="22" rx="3" stroke="#7060e8" strokeWidth="1.6"/>
                  <rect x="9" y="9" width="10" height="10" rx="2" stroke="#7060e8" strokeWidth="1.4"/>
                  <line x1="14" y1="1" x2="14" y2="5" stroke="#7060e8" strokeWidth="1.4" strokeLinecap="round"/>
                  <line x1="14" y1="23" x2="14" y2="27" stroke="#7060e8" strokeWidth="1.4" strokeLinecap="round"/>
                  <line x1="1" y1="14" x2="5" y2="14" stroke="#7060e8" strokeWidth="1.4" strokeLinecap="round"/>
                  <line x1="23" y1="14" x2="27" y2="14" stroke="#7060e8" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>AI identifies components</h3>
              <p>Our vision model detects body segments, maps joint pivot points, and identifies props with full hierarchy logic.</p>
              <div className={styles.stepConnector}>→</div>
            </div>

            <div className={styles.step}>
              <div className={styles.stepNum}>03</div>
              <div className={styles.stepIcon} style={{background:'rgba(5,219,100,.1)'}}>
                <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                  <path d="M6 14l5 5 11-10" stroke="#05db64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="14" cy="14" r="11" stroke="#05db64" strokeWidth="1.5"/>
                </svg>
              </div>
              <h3>Export rig-ready assets</h3>
              <p>Download layered SVGs with correct pivot points, a rig spec JSON, and Rive/AE config files. Zero rework.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className={styles.section} id="features" style={{paddingTop:0}}>
        <div className={styles.sectionInner}>
          <div className={`${styles.sectionTag} reveal`}>Features</div>
          <h2 className={`${styles.sectionTitle} reveal reveal-d1`}>
            Everything a rigger<br /><em>actually needs.</em>
          </h2>
          <p className={`${styles.sectionSub} reveal reveal-d2`}>
            Built specifically for 2D character animation — not a generic image slicer.
          </p>

          <div className={`${styles.featureGrid} reveal reveal-d2`}>

            {/* Wide feature: batch upload */}
            <div className={`${styles.featureCard} ${styles.wide}`}>
              <div className={styles.featureAccent} style={{background:'linear-gradient(90deg,#ff4d4d,transparent)'}} />
              <span className={styles.featureTag}>Batch Processing</span>
              <h3>Upload entire character rosters at once</h3>
              <p>Queue up to 50 character sheets in a single session. Rivio processes them in parallel — your entire cast, deconstructed before lunch.</p>
              <div className={styles.batchViz}>
                {['Hero','Villain','NPC_01','NPC_02','Boss','Minion'].map((n,i) => (
                  <div key={n} className={styles.batchItem} style={{animationDelay:`${i*0.15}s`}}>
                    <div className={styles.batchThumb} />
                    <span>{n}</span>
                    <span className={`${styles.batchStatus} ${i < 4 ? styles.done : styles.processing}`}>
                      {i < 4 ? '✓' : i === 4 ? '⟳' : '…'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pivot intelligence */}
            <div className={styles.featureCard}>
              <div className={styles.featureAccent} style={{background:'linear-gradient(90deg,#7060e8,transparent)'}} />
              <span className={styles.featureTag}>Pivot Intelligence</span>
              <h3>Correct pivots, every time</h3>
              <p>Shoulders get top-center, hips bottom-center. No more hunting for the right rotation anchor.</p>
              <div className={styles.pivotChips}>
                {['top-center','bottom-center','center','wrist','ankle','shoulder'].map(p => (
                  <span key={p} className={styles.chip}>{p}</span>
                ))}
              </div>
            </div>

            {/* Rig Preview */}
            <div className={`${styles.featureCard} ${styles.wide}`}>
              <div className={styles.featureAccent} style={{background:'linear-gradient(90deg,#05db64,transparent)'}} />
              <span className={styles.featureTag}>Live Rig Preview</span>
              <h3>Pose your character before you export</h3>
              <p>Drag pivot handles in the browser, test joint ranges, and verify rotation limits — all before downloading a single file. What you see is exactly what your animator gets.</p>
              <div className={styles.rigPreviewViz}>
                <div className={styles.rigFigure}>
                  <div className={styles.rigHead} />
                  <div className={styles.rigTorso} />
                  <div className={styles.rigArm} style={{left: '50%', transform:'translate(-120%,-10%) rotate(-20deg)', transformOrigin:'top center'}} />
                  <div className={styles.rigArm} style={{left: '50%', transform:'translate(20%,-10%) rotate(20deg)', transformOrigin:'top center'}} />
                  <div className={styles.rigLeg} style={{left: '50%', transform:'translate(-110%,0) rotate(-5deg)', transformOrigin:'top center'}} />
                  <div className={styles.rigLeg} style={{left: '50%', transform:'translate(10%,0) rotate(5deg)', transformOrigin:'top center'}} />
                  {[[-12,30],[12,30],[0,0],[-18,58],[18,58],[-10,80],[10,80]].map(([x,y],i) => (
                    <div key={i} className={styles.rigJoint} style={{left:`calc(50% + ${x}px)`, top:`${y}px`}} />
                  ))}
                </div>
                <div className={styles.rigControls}>
                  {[['Shoulder L', '-20°'],['Shoulder R', '+20°'],['Hip L', '-5°'],['Hip R', '+5°'],['Neck', '0°']].map(([name,val]) => (
                    <div key={name} className={styles.rigControl}>
                      <span className={styles.rigControlName}>{name}</span>
                      <div className={styles.rigControlBar}>
                        <div className={styles.rigControlFill} style={{width: val.includes('-') ? '35%' : val === '0°' ? '50%' : '65%'}} />
                        <div className={styles.rigControlHandle} style={{left: val.includes('-') ? '35%' : val === '0°' ? '50%' : '65%'}} />
                      </div>
                      <span className={styles.rigControlVal}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Export formats */}
            <div className={styles.featureCard}>
              <div className={styles.featureAccent} style={{background:'linear-gradient(90deg,#ff8c00,transparent)'}} />
              <span className={styles.featureTag}>Export</span>
              <h3>Direct to your tool</h3>
              <p>Platform-specific packages, not generic SVG dumps.</p>
              <div className={styles.exportList}>
                {[
                  { name:'Rive', desc:'State machines + blend shapes', icon:'◉', color:'#7060e8' },
                  { name:'After Effects', desc:'Null layers + expressions', icon:'▣', color:'#ff4d4d' },
                  { name:'Layered SVG', desc:'Named groups + pivot data', icon:'◈', color:'#ff8c00' },
                  { name:'Spine 2D', desc:'Bone + IK chain JSON', icon:'◆', color:'#05db64' },
                ].map(e => (
                  <div key={e.name} className={styles.exportRow}>
                    <span style={{fontSize:18, color:e.color}}>{e.icon}</span>
                    <div>
                      <div className={styles.exportName}>{e.name}</div>
                      <div className={styles.exportDesc}>{e.desc}</div>
                    </div>
                    <span className={styles.readyBadge}>Ready</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart naming */}
            <div className={styles.featureCard}>
              <div className={styles.featureAccent} style={{background:'linear-gradient(90deg,#e88fc7,transparent)'}} />
              <span className={styles.featureTag}>Smart Naming</span>
              <h3>Consistent layer naming across your whole project</h3>
              <p>Rivio applies your naming convention — camelCase, snake_case, or custom prefixes — to every exported layer, automatically.</p>
              <div className={styles.namingDemo}>
                <div className={styles.namingRow}>
                  <span className={styles.namingFrom}>head</span>
                  <span className={styles.namingArrow}>→</span>
                  <span className={styles.namingTo}>char_01/HEAD</span>
                </div>
                <div className={styles.namingRow}>
                  <span className={styles.namingFrom}>rightArm</span>
                  <span className={styles.namingArrow}>→</span>
                  <span className={styles.namingTo}>char_01/R_UPPER_ARM</span>
                </div>
                <div className={styles.namingRow}>
                  <span className={styles.namingFrom}>leg_l</span>
                  <span className={styles.namingArrow}>→</span>
                  <span className={styles.namingTo}>char_01/L_UPPER_LEG</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      {/* <section className={styles.section} style={{paddingTop:0}}>
        <div className={styles.sectionInner}>
          <div className={`${styles.sectionTag} reveal`}>Testimonials</div>
          <h2 className={`${styles.sectionTitle} reveal reveal-d1`}>Animators <em>love it.</em></h2>
          <p className={`${styles.sectionSub} reveal reveal-d2`}>From indie studios to freelancers — teams shipping characters faster than ever.</p>

          <div className={`${styles.testimonials} reveal reveal-d2`}>
            {[
              { quote: '"What used to take me half a day of manual Illustrator work now takes about four minutes. Genuinely insane."', name:'Maya Leung', role:'Motion Designer, Ubisoft', initials:'ML', color:'#ff4d4d' },
              { quote: '"The anatomy understanding is actually impressive. It knows the elbow goes between upper arm and forearm without me telling it."', name:'James Okafor', role:'2D Animator, Freelance', initials:'JO', color:'#7060e8' },
              { quote: '"We upload sheets Monday, have rigged characters Tuesday, start animating Wednesday. Rivio made that possible."', name:'Sofia Reyes', role:'Art Director, Studi.io', initials:'SR', color:'#05db64' },
            ].map(t => (
              <div key={t.name} className={styles.testimonial}>
                <p className={styles.testimonialQuote}>{t.quote}</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar} style={{background:`${t.color}22`, color:t.color}}>{t.initials}</div>
                  <div>
                    <div className={styles.testimonialName}>{t.name}</div>
                    <div className={styles.testimonialRole}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── PRICING ── */}
      <section className={styles.section} style={{paddingTop:0}} id="pricing">
        <div className={styles.sectionInner}>
          <div className={`${styles.sectionTag} reveal`}>Pricing</div>
          <h2 className={`${styles.sectionTitle} reveal reveal-d1`}>Simple, <em>transparent</em> pricing.</h2>
          <p className={`${styles.sectionSub} reveal reveal-d2`}>Start free. Scale when your pipeline does.</p>

          <div className={`${styles.pricingGrid} reveal reveal-d2`}>
            {[
              { name:'Starter', price:'$0', per:'Free forever', features:['5 characters / month','12-part decomposition','SVG export','Basic pivot detection','Community support'], featured: false },
              { name:'Pro', price:'$29', per:'per month', features:['Unlimited characters','Batch processing (50)','Live rig preview','Rive + AE + Spine export','Smart naming conventions','Priority processing'], featured: true },
              { name:'Studio', price:'$99', per:'per month', features:['Everything in Pro','5 team seats','API access + webhooks','Custom naming templates','SLA + dedicated support'], featured: false },
            ].map(p => (
              <div key={p.name} className={`${styles.pricingCard} ${p.featured ? styles.pricingFeatured : ''}`}>
                {p.featured && <span className={styles.popularBadge}>Most popular</span>}
                <div className={styles.pricingName}>{p.name}</div>
                <div className={styles.pricingPrice} style={p.featured ? {background:'var(--grad-fire)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'} : {}}>{p.price}</div>
                <div className={styles.pricingPer}>{p.per}</div>
                <ul className={styles.pricingFeatures}>
                  {p.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <button
                  className={p.featured ? styles.pricingBtnFilled : styles.pricingBtnOutline}
                  onClick={onShowApp}
                >
                  {p.featured ? 'Start Pro trial →' : p.price === '$0' ? 'Get started free' : 'Contact sales'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <div className={`${styles.ctaBanner} reveal`}>
        <div>
          <h2>Stop prepping.<br />Start <em>animating.</em></h2>
          <p>Upload your first character sheet today. Rig-ready assets in under 60 seconds. No credit card.</p>
        </div>
        <div className={styles.ctaActions}>
          <button className={styles.btnPrimary} onClick={onShowApp}>Upload your character</button>
          <button className={styles.btnSecondary} onClick={() => onNavTo('how')}>See how it works →</button>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <RivioLogo variant="fire" size={0.42} withDot={true} />
          <p className={styles.footerTagline}>AI-powered character sheet deconstruction for 2D animators and riggers.</p>
        </div>
        <div className={styles.footerCol}>
          <h4>Product</h4>
          <ul>
            <li><a onClick={() => onNavTo('features')}>Features</a></li>
            <li><a onClick={() => onNavTo('pricing')}>Pricing</a></li>
            <li><a>Changelog</a></li>
            <li><a>Roadmap</a></li>
          </ul>
        </div>
        <div className={styles.footerCol}>
          <h4>Resources</h4>
          <ul>
            <li><a>Documentation</a></li>
            <li><a>Tutorials</a></li>
            <li><a>API Reference</a></li>
            <li><a>Community</a></li>
          </ul>
        </div>
        <div className={styles.footerCol}>
          <h4>Launch</h4>
          <ul>
            <li><a onClick={onShowApp}>Open App</a></li>
            <li><a>About</a></li>
            <li><a>Blog</a></li>
            <li><a>Contact</a></li>
          </ul>
        </div>
      </footer>
      <div className={styles.footerBottom}>
        <span>© 2026 Rivio. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>

    </div>
  )
}

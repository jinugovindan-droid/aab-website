// Industries, About, Insights list, Insight article, Careers, Contact pages
const { useState: useStateP } = React;
const { pathForPage, pathForInsight, insightBySlug, INSIGHTS, DEFAULT_INSIGHT } = window.AARoutes;
const { LucideHost } = window;

// ---------- Industries ----------
function IndustriesPage({ onNav }) {
  const sectors = [
  { id: 'gov', n: '01', t: 'Government & public sector',
    d: 'Statutory filings, regulatory submissions and Auditor General queries. We work to public-sector procurement standards and clearance protocols.',
    tags: ['Statutory', 'Procurement', 'Performance audit'],
    cases: ['Federal entity · 18-month statutory remediation', 'Emirate authority · annual statutory'],
    note: { slug: 'fta-decision-15-corporate-tax-exemption', label: 'Government-owned companies: Corporate Tax exemption now 90 business days after year-end →' } },
  { id: 'ent', n: '02', t: 'Large enterprises',
    d: 'Group consolidations, Corporate Tax compliance and M&A advisory. Custom controls per legal entity, with intercompany elimination logs.',
    tags: ['Consolidation', 'CT', 'M&A', 'Group reporting'],
    cases: ['Listed industrial · CT-FY26 first filing', 'Diversified holding · 14-entity consolidation'] },
  { id: 'sme', n: '03', t: 'SMEs & family offices',
    d: 'Outsourced finance function, VAT and on-demand advisory. The same control framework, scaled to the engagement.',
    tags: ['Outsourced finance', 'VAT', 'Advisory'],
    cases: ['Trading SME · monthly close + VAT', 'Family office · valuation & restructuring'] },
  { id: 'fin', n: '04', t: 'Financial services',
    d: 'SCA / CBUAE-regulated entities, asset managers and insurers. Controls attestation and risk-and-control matrix design.',
    tags: ['SCA', 'CBUAE', 'Controls attestation'],
    cases: ['Category-3 broker · controls report', 'Insurance MGA · group consolidation'] },
  { id: 're', n: '05', t: 'Real estate & construction',
    d: 'Revenue recognition under IFRS 15, project costing, lease accounting and developer-side valuation work.',
    tags: ['IFRS 15', 'Project costing', 'Valuation'],
    cases: ['Master developer · IFRS 15 conversion', 'Contractor · cost-overrun review'] },
  { id: 'hc', n: '06', t: 'Healthcare & education',
    d: 'Regulatory cost reporting, funder reconciliation and DOH / KHDA compliance support.',
    tags: ['DOH', 'KHDA', 'Funder reporting'],
    cases: ['Hospital group · DOH cost reporting', 'School operator · KHDA submission'] }];

  return (
    <div>
      <section style={{ background: '#fff', borderBottom: '1px solid var(--aa-rule)', padding: '64px 0 56px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'end' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Industries</div>
              <h1 style={{
                fontFamily: 'var(--aa-font-display)', fontWeight: 700,
                fontSize: 'clamp(44px, 6vw, 72px)',
                textTransform: 'uppercase', letterSpacing: '0.01em',
                margin: 0, color: 'var(--aa-charcoal)', lineHeight: 1.0
              }}>
                Sector-shaped,<br />but never<br />
                <span style={{ color: 'var(--aa-cyan-text)' }}>sector-bound</span>.
              </h1>
            </div>
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.6, maxWidth: 460, margin: 0 }}>
              We have institutional depth in six sectors. The control framework is shared; the regulatory landscape and the disclosure language change.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {sectors.map((s, i) =>
          <div key={s.id} style={{
            display: 'grid',
            gridTemplateColumns: '80px 1.2fr 2fr 1fr',
            gap: 32, padding: '40px 0',
            borderTop: i === 0 ? '2px solid var(--aa-charcoal)' : '1px solid var(--aa-rule)',
            alignItems: 'start'
          }}>
              <div className="mono" style={{ fontSize: 14, color: 'var(--aa-steel)', paddingTop: 6 }}>{s.n}</div>
              <div>
                <div style={{ fontFamily: 'var(--aa-font-display)', fontWeight: 700, fontSize: 26, textTransform: 'uppercase', letterSpacing: '0.01em', color: 'var(--aa-charcoal)', lineHeight: 1.15 }}>{s.t}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                  {s.tags.map((tg) => <span key={tg} className="pill pill--charcoal">{tg}</span>)}
                </div>
              </div>
              <div style={{ fontSize: 15, color: 'var(--aa-steel-700)', lineHeight: 1.6 }}>
                {s.d}
                {s.note && (
                  <div style={{ marginTop: 12 }}>
                    <a href={pathForInsight(s.note.slug)} onClick={(e) => { e.preventDefault(); onNav('insight', s.note.slug); }}
                      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}>{s.note.label}</a>
                  </div>
                )}
              </div>
              <div>
                <div className="eyebrow eyebrow--steel" style={{ fontSize: 11, marginBottom: 10 }}>Recent</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--aa-charcoal)' }}>
                  {s.cases.map((c) => <div key={c}>· {c}</div>)}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Industry landing pages */}
      <section className="section section--off">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">Industries we serve</div><h2>Accounting, shaped to your sector.</h2></div>
          <div className="aa-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: '1px solid var(--aa-rule)', background: '#fff' }}>
            {[
              ['industry-real-estate', 'Real estate & property', 'Developers, property and jointly-owned-property managers — IFRS 15, service charges and escrow.'],
              ['industry-construction', 'Construction & contracting', 'Over-time revenue, work-in-progress, retention and project costing.'],
              ['industry-trading', 'Trading & distribution', 'Inventory and COGS, import/export VAT and margin you can see.'],
              ['industry-hospitality', 'Hospitality, F&B & restaurants', 'Multi-outlet consolidation, daily reconciliation and food-cost control.'],
              ['industry-ecommerce', 'E-commerce & retail', 'Gateway and marketplace reconciliation and multi-channel VAT.'],
              ['industry-manufacturing', 'Manufacturing', 'Cost accounting, inventory valuation and fixed-asset discipline.'],
            ].map(([pg, t, d], i) => (
              <a key={pg} href={pathForPage(pg)} onClick={(e) => { e.preventDefault(); onNav(pg); }}
                style={{ textDecoration: 'none', color: 'inherit', padding: 28, borderRight: (i % 3 !== 2) ? '1px solid var(--aa-rule)' : 'none', borderTop: i >= 3 ? '1px solid var(--aa-rule)' : 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{t}</div>
                <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{d}</div>
                <div style={{ marginTop: 'auto', paddingTop: 10, color: 'var(--aa-cyan-text)', fontWeight: 600, fontSize: 13 }}>Explore →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — same single source as the FAQPage JSON-LD (routes.js FAQ_BY_PAGE). */}
      {(window.AARoutes && window.AARoutes.FAQ_BY_PAGE && window.AARoutes.FAQ_BY_PAGE.industries || []).length > 0 && (
        <section className="section">
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="section-head">
              <div className="section-head__eyebrow">FAQ</div>
              <h2>Industry accounting, answered.</h2>
            </div>
            <div style={{ borderTop: '1px solid var(--aa-rule)' }}>
              {window.AARoutes.FAQ_BY_PAGE.industries.map((f, i) => (
                <details key={i} style={{ borderBottom: '1px solid var(--aa-rule)', padding: '18px 4px' }}>
                  <summary style={{ cursor: 'pointer', fontSize: 17, fontWeight: 600, color: 'var(--aa-charcoal)', listStyle: 'none', display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                    <span>{f.q}</span>
                    <span style={{ color: 'var(--aa-cyan-text)', flexShrink: 0 }}>+</span>
                  </summary>
                  <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.65, color: 'var(--aa-steel-700)' }}>{f.a}</p>
                </details>
              ))}
            </div>
            <p style={{ marginTop: 16, fontSize: 12.5, color: 'var(--aa-steel)' }}>Rules current as at {(window.AARoutes && window.AARoutes.TAX_RULES_ASOF) || 'August 2026'} — general guidance, not tax advice.</p>
          </div>
        </section>
      )}
    </div>);

}

// ---------- About ----------
function AboutPage({ onNav }) {
  const team = [
  { name: 'Jinu Govindan', role: 'Founder Director', bio: 'M.Com · CMA. Management consultant, trainer and subject matter expert in Accounting, Financial Management, Taxation and Strategic Planning. 20 years in UAE across Trading, Construction, Manufacturing, Media, Holding Companies and Hospitality.' },
  { name: 'Sabith Abdul Rahman', role: 'Director — CFO Services', bio: 'CMA · MBA (Finance). Senior finance leader with 28+ years in the UAE and GCC, including multiple Group CFO roles across Manufacturing, Construction, Facilities Management and Trading. Expert in financial strategy, FP&A, treasury and IFRS reporting — strong controls and value-creation focus.' },
  { name: 'Johncy Mathew', role: 'Relationships Manager', bio: 'B.Com. Dual marketing-and-finance leader with 20+ years across the Gulf in retail and corporate marketing. Commands brand strategy, go-to-market planning and client relationship management while owning the commercial numbers behind them — marketing budgets, P&L, pricing and ROI. Pairs financial discipline with market insight to convert spend into measurable demand and durable positioning.' },
  { name: 'Jinu Kurikesu', role: 'Audit Manager', bio: 'CMA. Finance professional with 8+ years heading Accounts, Finance and Corporate divisions. Expert in Construction, Manufacturing, Retail and Trading industries.' },
  { name: 'CA Kiran Prasad S', role: 'Accounts, Audit & Taxation Manager', bio: 'B.Com · ACA. 10+ years across accounting, auditing and taxation. 3 years Big 4 experience at KPMG in Audit (Wealth and Asset Management) — disciplined risk and controls focus.' },
  { name: 'Ratheesh Manoharan', role: 'Manager · IT Operations', bio: 'ITIL V3 Certified Professional. IT Service Delivery Management, Quality Assurance, Design and Implementations.' }];
  // Founded 2017: the count moves on by itself each January.
  const years = new Date().getFullYear() - 2017;
  const yearsWord = ['Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'][years - 9] || String(years);

  return (
    <div>
      <section className="aa-hero-image" style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--aa-rule)', padding: '88px 0 96px' }}>
        <HeroPhoto name="chess-row" priority alt="A row of distinct crystal chess pieces aligned on polished marble — many engagements, one framework" />
        <div className="aa-hero-image__bg" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="eyebrow" style={{ marginBottom: 16, color: 'var(--aa-cyan-200)' }}>About the firm</div>
          <h1 style={{
            fontFamily: 'var(--aa-font-display)', fontWeight: 700,
            fontSize: 'clamp(44px, 6vw, 80px)',
            textTransform: 'uppercase', letterSpacing: '0.005em',
            margin: 0, color: '#fff', lineHeight: 1.0, maxWidth: 1100, textWrap: 'balance'
          }}>
            Many hands. One framework.<br />Built on <span style={{ color: 'var(--aa-cyan-text)' }}>controls</span>.
          </h1>
          <div className="aa-stack-sm" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, marginTop: 48 }}>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.85)', lineHeight: 1.6, margin: 0 }}>
              Authentic Accounting and Bookkeeping L.L.C was founded in 2017 to do compliance and advisory the way an audit committee would want it done — written down, reviewed twice, archived in full. {yearsWord} years on, we deliver a thousand-plus engagements a year against the same control framework that started us.
            </p>
            <div style={{ borderTop: '2px solid var(--aa-cyan)', paddingTop: 18 }}>
              <div className="eyebrow" style={{ marginBottom: 12, color: 'var(--aa-cyan-200)' }}>Operating principles</div>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.88)' }}>
                <li>· One control framework, scaled to the engagement.</li>
                <li>· Two-line review on every deliverable.</li>
                <li>· Position memos for every contested item.</li>
                <li>· Closeout packs archived for the statutory period.</li>
                <li>· Independence register reviewed quarterly.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section--off">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">Trajectory</div>
            <h2>{yearsWord} years, no shortcuts.</h2>
          </div>
          {(() => {
            // TTM engagements per milestone year. Anchors: 2018 = the 70
            // first-quarter VAT returns (≈280/yr) and 2026 = the published
            // 1,200+ TTM. Interim years are ≈ approximations of the same
            // curve — near-flat until UAE Corporate Tax lands, then the ramp.
            const TRAJ = [
              ['2017', 12, '12', 'Founded', 'Single-partner firm in Dubai. First retained client: a logistics SME.'],
              ['2018', 280, '≈280', 'VAT launch', 'UAE introduces 5% VAT. We file 70 first-quarter returns.'],
              ['2020', 340, '≈340', 'Steady base', 'The compliance base holds through the pandemic — closes and filings stay on schedule.'],
              ['2022', 410, '≈410', 'Referral growth', 'The client base widens by referral; advisory becomes a steady second line.'],
              ['2023', 480, '≈480', 'CT era opens', 'UAE Corporate Tax takes effect. Impact assessments and registrations begin.'],
              ['2024', 800, '≈800', 'CT readiness', 'UAE Corporate Tax registration and first-period filing get under way across our client base.'],
              ['2025', 1000, '≈1,000', 'First CT returns', 'First Corporate Tax returns filed at scale; e-invoicing readiness engagements begin.'],
              ['2026', 1200, '1,200+', 'Seven emirates', 'TTM engagements cross 1,200. Serving clients across all seven emirates of the UAE.'],
            ];
            const MAX = 1200;
            return (
              <>
                {/* Growth strip — one series, so one hue; every bar's value is
                    printed below it (no tooltip layer needed). */}
                <div className="aa-growth" role="img" aria-label="Engagements delivered per year: 12 in 2017, about 280 in 2018, about 340 in 2020, about 410 in 2022, about 480 in 2023, about 800 in 2024, about 1,000 in 2025, and 1,200-plus in 2026.">
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--aa-steel)', marginBottom: 16 }}>
                    Engagements delivered per year
                  </div>
                  <div className="aa-growth__bars" aria-hidden="true">
                    {TRAJ.map(([yr, v, label]) => (
                      <div key={yr} className="aa-growth__col" title={`${yr}: ${label} engagements`}>
                        <div className="aa-growth__bar" style={{ height: Math.max(3, Math.round(88 * v / MAX)) }} />
                      </div>
                    ))}
                  </div>
                  <div className="aa-growth__labels" aria-hidden="true">
                    {TRAJ.map(([yr, , label]) => (
                      <div key={yr} className="aa-growth__lab">
                        <div className="mono aa-growth__val" style={{ fontSize: 11, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{label}</div>
                        <div className="mono" style={{ fontSize: 10, color: 'var(--aa-steel)', marginTop: 2 }}>{yr}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="aa-traj-grid">
                  {TRAJ.map(([yr, , label, t, d]) => (
                    <div key={yr} style={{ borderTop: '1px solid var(--aa-rule-strong)' }}>
                      <div style={{ width: 12, height: 12, background: 'var(--aa-cyan)', borderRadius: '50%', marginTop: -6, marginBottom: 14, position: 'relative', zIndex: 1, border: '3px solid var(--aa-surface-off)' }}></div>
                      <div className="mono" style={{ fontSize: 13, color: 'var(--aa-cyan-text)', fontWeight: 600 }}>{yr}</div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--aa-charcoal)', marginTop: 6 }}>{t}</div>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--aa-steel-700)', marginTop: 5 }}>{label} engagements / yr</div>
                      <div style={{ fontSize: 12, color: 'var(--aa-steel-700)', marginTop: 6, lineHeight: 1.5 }}>{d}</div>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">Partner & directors</div>
            <h2>The people who sign the work.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--aa-rule)', borderLeft: '1px solid var(--aa-rule)' }}>
            {team.map((p) =>
            <div key={p.name} style={{
              padding: 28,
              borderRight: '1px solid var(--aa-rule)',
              borderBottom: '1px solid var(--aa-rule)',
              display: 'flex', flexDirection: 'column', gap: 16,
              minHeight: 240, background: '#fff'
            }}>
                <div style={{
                width: 64, height: 64,
                background: 'var(--aa-charcoal)', '--aa-cyan-text': 'var(--aa-cyan)',
                color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--aa-font-display)', fontWeight: 700, fontSize: 22,
                letterSpacing: '0.04em'
              }}>
                  {p.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{p.name}</div>
                  <div className="eyebrow eyebrow--steel" style={{ fontSize: 11, marginTop: 4 }}>{p.role}</div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{p.bio}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="section section--dark">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64 }}>
          <div>
            <div className="eyebrow eyebrow--cyan-light" style={{ marginBottom: 16 }}>Quality function</div>
            <h2 style={{
              fontFamily: 'var(--aa-font-display)', fontWeight: 700, color: '#fff',
              fontSize: 'clamp(32px, 4vw, 48px)', textTransform: 'uppercase',
              letterSpacing: '0.01em', margin: 0, lineHeight: 1.05
            }}>
              An internal second line that owns standards.
            </h2>
            <p style={{ marginTop: 20, fontSize: 16, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
              Independence register, engagement standards, file retention and review cadence are owned by a director-led quality function — separate from delivery.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'rgba(255,255,255,0.08)' }}>
            {[
            ['Engagement Standards Manual', 'v3.4 · 2026'],
            ['Independence policy', 'Reviewed quarterly'],
            ['File retention', '5 to 15 years, as each tax law requires'],
            ['Quality monitoring', 'Annual cold-file review'],
            ['Whistleblower channel', 'Independent third party']].
            map(([k, v]) =>
            <div key={k} style={{ background: 'var(--aa-charcoal)', '--aa-cyan-text': 'var(--aa-cyan)', padding: '20px 24px', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#fff', fontWeight: 500 }}>{k}</span>
                <span style={{ color: 'var(--aa-cyan-200)', fontFamily: 'var(--aa-font-mono)', fontSize: 13 }}>{v}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>);

}

// ---------- Insights list ----------
const INSIGHT_MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function insightTime(d) {
  const p = String(d || '').split(' ');
  return new Date(parseInt(p[2], 10) || 2017, INSIGHT_MONTHS[p[1]] || 0, parseInt(p[0], 10) || 1).getTime();
}

function InsightsPage({ onNav }) {
  const articles = INSIGHTS.filter((a) => a.published).slice().sort((a, b) => insightTime(b.date) - insightTime(a.date));

  const [filter, setFilter] = useStateP('All');
  const tags = ['All', 'Corporate Tax', 'VAT', 'E-Invoicing', 'Bookkeeping', 'Financial Reporting', 'Advisory', 'Valuations', 'M&A', 'Controls'];
  const list = filter === 'All' ? articles : articles.filter((a) => a.tag === filter);

  const featured = articles[0];
  const openInsight = (e, slug) => { e.preventDefault(); onNav('insight', slug); };

  return (
    <div>
      <section style={{ background: '#fff', borderBottom: '1px solid var(--aa-rule)', padding: '64px 0 56px' }}>
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Insights</div>
          <h1 style={{
            fontFamily: 'var(--aa-font-display)', fontWeight: 700,
            fontSize: 'clamp(44px, 6vw, 72px)',
            textTransform: 'uppercase', letterSpacing: '0.01em',
            margin: 0, color: 'var(--aa-charcoal)', lineHeight: 1.0
          }}>
            Notes from the desk.
          </h1>
          <p className="muted" style={{ fontSize: 17, lineHeight: 1.6, marginTop: 24, maxWidth: 720 }}>
            Working notes on regulation, controls and practice. Written by the partner and directors for finance teams, Boards, and counsel.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="section">
        <div className="container">
          <a href={pathForInsight(featured.slug)} onClick={(e) => openInsight(e, featured.slug)}
            aria-label={'Featured note: ' + featured.title} style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0,
            border: '1px solid var(--aa-rule)', textDecoration: 'none', color: 'inherit',
            background: '#fff'
          }}>
            <div style={{
              background: 'var(--aa-charcoal)', '--aa-cyan-text': 'var(--aa-cyan)',
              padding: 56,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 360,
              position: 'relative', overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 24, right: 24, display: 'flex', gap: 8 }}>
                <span className="pill" style={{ background: 'rgba(0,176,240,0.2)', color: 'var(--aa-cyan-200)', borderColor: 'transparent' }}>Featured</span>
              </div>
              {/* big number-style watermark */}
              <div aria-hidden="true" style={{
                position: 'absolute', right: -20, bottom: -40,
                fontFamily: 'var(--aa-font-display)', fontWeight: 700,
                fontSize: 280, color: 'rgba(0,176,240,0.08)', lineHeight: 0.85
              }}>{featured.tag === 'VAT' ? '5%' : featured.tag === 'Corporate Tax' ? '9%' : ''}</div>
              <div className="eyebrow" style={{ color: 'var(--aa-cyan-text)', position: 'relative' }}>{featured.tag} · {featured.date}</div>
              <div style={{ position: 'relative' }}>
                <div style={{ fontFamily: 'var(--aa-font-display)', fontWeight: 700, fontSize: 36, textTransform: 'uppercase', letterSpacing: '0.01em', color: '#fff', lineHeight: 1.1, textWrap: 'balance' }}>
                  {featured.title}
                </div>
                <div style={{ marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,0.6)', display: 'flex', gap: 16 }}>
                  <span>By {featured.author}</span>
                  <span>{featured.read} read</span>
                </div>
              </div>
            </div>
            <div style={{ padding: 56, display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
              <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--aa-charcoal-800)', margin: 0 }}>
                {featured.excerpt}
              </p>
              {featured.chips && featured.chips.length > 0 && (
                <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
                  {featured.chips.map((c) => <span key={c} className="pill pill--charcoal">{c}</span>)}
                </div>
              )}
              <span style={{ marginTop: 16, color: 'var(--aa-cyan-text)', fontWeight: 600, fontSize: 14 }}>Read the full note →</span>
            </div>
          </a>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="section section--off">
        <div className="container">
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
            {tags.map((t) =>
            <button key={t} onClick={() => setFilter(t)} aria-pressed={filter === t} style={{
              padding: '8px 14px', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase',
              fontWeight: 600, fontFamily: 'var(--aa-font-sans)',
              background: filter === t ? 'var(--aa-charcoal)' : '#fff',
              color: filter === t ? '#fff' : 'var(--aa-charcoal)',
              border: '1px solid ' + (filter === t ? 'var(--aa-charcoal)' : 'var(--aa-rule-strong)'),
              cursor: 'pointer'
            }}>{t}</button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0, borderTop: '1px solid var(--aa-rule)', borderLeft: '1px solid var(--aa-rule)' }}>
            {list.map((a) =>
            <a key={a.slug} href={pathForInsight(a.slug)} onClick={(e) => openInsight(e, a.slug)}
              aria-label={a.title + (a.published ? '' : ' (in preparation)')} style={{
              padding: 32, background: '#fff',
              borderRight: '1px solid var(--aa-rule)', borderBottom: '1px solid var(--aa-rule)',
              display: 'flex', flexDirection: 'column', gap: 14,
              textDecoration: 'none', color: 'inherit',
              minHeight: 220
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
                  <span style={{ color: 'var(--aa-cyan-text)' }}>{a.tag}</span>
                  <span style={{ color: 'var(--aa-steel)' }}>{a.date}</span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--aa-charcoal)', lineHeight: 1.25, textWrap: 'balance' }}>{a.title}</div>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--aa-steel)' }}>
                  <span>{a.author}</span>
                  {a.published
                    ? <span>{a.read} read</span>
                    : <span className="pill" style={{ fontSize: 10, background: 'var(--aa-surface-off)', color: 'var(--aa-steel-700)', borderColor: 'var(--aa-rule-strong)' }}>In preparation</span>}
                </div>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>);

}

// ---------- Single article: written body for the published note ----------
function FreeZoneArticleBody() {
  return (
    <div className="container" style={{ maxWidth: 820, padding: '32px', fontSize: 17, lineHeight: 1.75, color: 'var(--aa-charcoal-800)' }}>
      <p style={{ fontSize: 19, color: 'var(--aa-charcoal)', fontWeight: 500, lineHeight: 1.5 }}>
        The UAE free-zone tax rules — Cabinet Decision 100 of 2023 and Ministerial Decision 229 of 2025 (which replaced MD 265 of 2023) — are being read three different ways by tax teams in the UAE. We unpack the three traps we keep seeing in client positions — and what the consequence is at filing.
      </p>
      <h2 style={{ fontFamily: 'var(--aa-font-display)', fontSize: 28, marginTop: 40, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.01em' }}>1. Substance is tested per activity; income is classified per transaction.</h2>
      <p>Two different tests are routinely collapsed into one. Adequate substance is assessed at the level of the free-zone person for each qualifying activity: the core income-generating activities must actually be carried out in the zone, with adequate qualified staff, assets and operating expenditure — or outsourced to another person in a free zone or designated zone, whether or not it is related to you, with adequate supervision on your side. Separately, each stream of income is classified as qualifying or non-qualifying, and that classification is effectively a per-transaction question.</p>
      <p>This is the most common position error we have re-papered: clients treat both as a once-a-year statement. The substance file has to evidence real activity in the zone, and the income trail has to be tagged at source so qualifying and non-qualifying revenue can be told apart at filing.</p>

      {/* Pull quote */}
      <blockquote style={{
        margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)',
        paddingLeft: 24, fontFamily: 'var(--aa-font-display)',
        fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)',
        textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700
      }}>
        “Substance is tested per activity in the zone; income is classified per transaction. Neither survives as a year-end memo.”
      </blockquote>

      <h2 style={{ fontFamily: 'var(--aa-font-display)', fontSize: 28, marginTop: 40, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.01em' }}>2. There is no annual election to be a QFZP.</h2>
      <p>A free-zone person is automatically a Qualifying Free Zone Person for a tax period whenever it meets the conditions — there is no yearly election to claim the 0% rate. The only election available is the option to opt out and be taxed under the standard 9% regime. What is sticky is failure: breach the conditions in a period and the person loses QFZP status from the start of that tax period and for the four subsequent tax periods. Boards should treat the conditions as binding for the life of the current commercial structure, not something re-chosen each return.</p>

      <h2 style={{ fontFamily: 'var(--aa-font-display)', fontSize: 28, marginTop: 40, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.01em' }}>3. Non-qualifying revenue is capped — watch the de minimis.</h2>
      <p>Qualifying status is not lost the moment a sliver of non-qualifying revenue appears: the de minimis rule allows non-qualifying revenue up to the lower of 5% of total revenue or AED 5 million. Above that ceiling, QFZP status falls away from the start of that tax period and for the four tax periods after it. The excluded activities are now enumerated in Ministerial Decision 229 of 2025, which replaced Ministerial Decision 265 of 2023. In our experience, activities that share a contract, a counterparty or an underlying asset with an excluded activity invite scrutiny — so map them against both the list and your de minimis headroom before signing.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>What we recommend</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>Tag every revenue line at source with a qualifying / non-qualifying flag.</li>
          <li>Re-test the QFZP conditions every tax period, even when nothing has changed.</li>
          <li>Map every excluded-activity-adjacent contract against the de minimis limit before signing.</li>
        </ul>
      </div>
    </div>
  );
}

// ---------- E-invoicing guide cluster (general-information pages) ----------
const ART = { maxWidth: 760, padding: '32px', fontSize: 17, lineHeight: 1.75, color: 'var(--aa-charcoal-800)' };
const LEAD = { fontSize: 19, color: 'var(--aa-charcoal)', fontWeight: 500, lineHeight: 1.5 };
const H3 = { fontFamily: 'var(--aa-font-display)', fontSize: 28, marginTop: 40, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.01em' };

// Shared call-to-action that routes readers into the readiness assessment tool.
function EInvoiceCTA({ onNav }) {
  return (
    <div style={{ background: 'var(--aa-charcoal)', '--aa-cyan-text': 'var(--aa-cyan)', color: '#fff', padding: 28, marginTop: 40 }}>
      <div className="eyebrow" style={{ color: 'var(--aa-cyan-text)', marginBottom: 8 }}>Free · Instant personalised PDF</div>
      <div style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.3, marginBottom: 8 }}>Find your exact e-invoicing deadline in two minutes.</div>
      <p style={{ margin: '0 0 16px', fontSize: 14, color: 'rgba(255,255,255,0.78)', lineHeight: 1.6 }}>
        Answer a few questions and download your personalised readiness status — your phase, your ASP and go-live dates with live day-counts, and your next steps.
      </p>
      <button className="btn btn--primary btn--sm" onClick={() => { try { window.dispatchEvent(new Event('aa:open-einvoice')); } catch (e) { onNav('e-invoicing'); } }}>
        Get your readiness status
        <i data-lucide="arrow-right" style={{ width: 14, height: 14 }}></i>
      </button>
    </div>
  );
}

// Cross-links to the other guides in the cluster.
function EInvoiceGuideLinks({ onNav, current }) {
  const links = [
    ['uae-e-invoicing-explained', 'UAE e-invoicing explained: a plain-English guide'],
    ['uae-e-invoicing-deadlines-phases', 'UAE e-invoicing deadlines and phases'],
    ['choosing-accredited-service-provider-asp', 'Choosing an Accredited Service Provider (ASP)'],
    ['prepare-erp-for-uae-e-invoicing', 'Getting your ERP ready for e-invoicing'],
    ['md-269-e-invoicing-exclusions', 'The new exclusions in Ministerial Decision 269 of 2026'],
  ].filter(([s]) => s !== current);
  return (
    <div style={{ marginTop: 36, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
      <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>More in this series</div>
      <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
        {links.map(([slug, label]) => (
          <li key={slug}>
            <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
              style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>
              {label} →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The OpenPeppol 5-corner model as a figure. Colors are the token hexes
// (SVG attributes can't read CSS custom properties). Wrapped in an
// overflow-x scroller so phones get a legible diagram instead of a shrunken one.
function FiveCornerDiagram() {
  const box = { fill: '#fff', stroke: '#C7C8CA', strokeWidth: 1 };
  const title = { fontSize: 15, fontWeight: 700, fill: '#1A1A2E', fontFamily: 'inherit' };
  const cap = { fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' };
  const Badge = ({ x, y, n, dark }) => (
    <g>
      <circle cx={x} cy={y} r={13} fill={dark ? '#00B0F0' : '#176E93'} />
      <text x={x} y={y + 4.5} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: '#fff', fontFamily: 'inherit' }}>{n}</text>
    </g>
  );
  return (
    <figure style={{ margin: '36px 0 40px' }}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 408"
          role="img"
          aria-label="Diagram of the OpenPeppol 5-corner model. Corner 1, the supplier, sends the invoice to corner 2, its Accredited Service Provider, which validates it and transmits it across the Peppol network to corner 3, the buyer's Accredited Service Provider, which delivers it to corner 4, the buyer. The buyer's provider sends an electronic confirmation back to the supplier through the supplier's provider. Both providers report tax data to corner 5, the Federal Tax Authority."
          style={{ display: 'block', width: '100%', minWidth: 560, height: 'auto' }}
        >
          <defs>
            <marker id="aa5c-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#1A1A2E" />
            </marker>
            <marker id="aa5c-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#176E93" />
            </marker>
            <marker id="aa5c-arrow-resp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#00B0F0" />
            </marker>
          </defs>

          {/* Corner 1 — Supplier */}
          <rect x="60" y="24" width="160" height="76" {...box} />
          <Badge x={60} y={24} n="1" />
          <text x="84" y="52" style={title}>Supplier</text>
          <text x="84" y="72" style={cap}><tspan x="84">Issues the invoice</tspan><tspan x="84" dy="14">from the ERP / POS</tspan></text>

          {/* Corner 4 — Buyer */}
          <rect x="500" y="24" width="160" height="76" {...box} />
          <Badge x={500} y={24} n="4" />
          <text x="524" y="52" style={title}>Buyer</text>
          <text x="524" y="72" style={cap}><tspan x="524">Receives the invoice —</tspan><tspan x="524" dy="14">checks &amp; posts it</tspan></text>

          {/* Corner 2 — Sender ASP */}
          <rect x="60" y="158" width="160" height="84" {...box} />
          <Badge x={60} y={158} n="2" />
          <text x="84" y="186" style={title}>Sender ASP</text>
          <text x="84" y="206" style={cap}><tspan x="84">Validates &amp; converts to</tspan><tspan x="84" dy="14">PINT AE XML</tspan></text>

          {/* Corner 3 — Receiver ASP */}
          <rect x="500" y="158" width="160" height="84" {...box} />
          <Badge x={500} y={158} n="3" />
          <text x="524" y="186" style={title}>Receiver ASP</text>
          <text x="524" y="206" style={cap}><tspan x="524">Checks &amp; delivers</tspan><tspan x="524" dy="14">to the buyer</tspan></text>

          {/* Peppol network bus */}
          <rect x="296" y="180" width="128" height="40" rx="20" fill="#E9F6FC" stroke="#00B0F0" strokeWidth="1" />
          <text x="360" y="197" textAnchor="middle" style={{ fontSize: 10, fontWeight: 700, fill: '#176E93', letterSpacing: '0.1em', fontFamily: 'inherit' }}>PEPPOL</text>
          <text x="360" y="210" textAnchor="middle" style={{ fontSize: 10, fontWeight: 700, fill: '#176E93', letterSpacing: '0.1em', fontFamily: 'inherit' }}>NETWORK</text>

          {/* Corner 5 — FTA */}
          <rect x="280" y="308" width="160" height="72" fill="#1A1A2E" />
          <Badge x={280} y={308} n="5" dark />
          <text x="304" y="336" style={{ ...title, fill: '#fff' }}>FTA</text>
          <text x="304" y="356" style={{ ...cap, fill: '#9BD9F2' }}><tspan x="304">Receives tax data</tspan><tspan x="304" dy="14">from both providers</tspan></text>

          {/* Invoice flow (solid) */}
          <line x1="140" y1="100" x2="140" y2="152" stroke="#1A1A2E" strokeWidth="1.6" markerEnd="url(#aa5c-arrow)" />
          <line x1="220" y1="200" x2="290" y2="200" stroke="#1A1A2E" strokeWidth="1.6" markerEnd="url(#aa5c-arrow)" />
          <line x1="424" y1="200" x2="494" y2="200" stroke="#1A1A2E" strokeWidth="1.6" markerEnd="url(#aa5c-arrow)" />
          <line x1="580" y1="158" x2="580" y2="106" stroke="#1A1A2E" strokeWidth="1.6" markerEnd="url(#aa5c-arrow)" />

          {/* Confirmation (dotted), as in the Ministry's Electronic Invoicing
              Guidelines, 5.1: corner 3 validates and confirms to corner 2, across
              under the network, and corner 2 forwards it up to corner 1. */}
          <line x1="500" y1="228" x2="226" y2="228" stroke="#00B0F0" strokeWidth="1.4" strokeDasharray="2 4" markerEnd="url(#aa5c-arrow-resp)" />
          <line x1="104" y1="158" x2="104" y2="106" stroke="#00B0F0" strokeWidth="1.4" strokeDasharray="2 4" markerEnd="url(#aa5c-arrow-resp)" />

          {/* Tax-data reporting (dashed) — endpoints stop at the FTA box edges
              so the arrowheads stay visible (badge 5 sits on the top-left corner). */}
          <line x1="180" y1="242" x2="274" y2="326" stroke="#176E93" strokeWidth="1.4" strokeDasharray="5 4" markerEnd="url(#aa5c-arrow-cyan)" />
          <line x1="540" y1="242" x2="446" y2="326" stroke="#176E93" strokeWidth="1.4" strokeDasharray="5 4" markerEnd="url(#aa5c-arrow-cyan)" />

          {/* Legend */}
          <line x1="60" y1="398" x2="88" y2="398" stroke="#1A1A2E" strokeWidth="1.6" />
          <text x="96" y="402" style={cap}>Invoice flow</text>
          <line x1="192" y1="398" x2="220" y2="398" stroke="#176E93" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="228" y="402" style={cap}>Tax-data reporting</text>
          <line x1="352" y1="398" x2="380" y2="398" stroke="#00B0F0" strokeWidth="1.4" strokeDasharray="2 4" />
          <text x="388" y="402" style={cap}>Confirmation back to the supplier</text>
        </svg>
      </div>
      <figcaption className="mono" style={{ fontSize: 11, color: 'var(--aa-steel)', marginTop: 10, letterSpacing: '0.06em' }}>
        THE OPENPEPPOL 5-CORNER MODEL, AS ADOPTED BY THE UAE
      </figcaption>
    </figure>
  );
}

function EInvoiceExplainedBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        “E-invoicing” does not mean emailing a PDF. Under the UAE’s new mandate, an e-invoice is a structured data file — exchanged machine-to-machine through accredited providers — that your accounting system and your counterparty’s system can both read without anyone re-typing it. Here is what is changing, and why.
      </p>

      <h2 style={H3}>1. From documents to structured data</h2>
      <p>Today most businesses issue an invoice as a PDF, a printout or a Word file — a document a human reads. A UAE e-invoice is instead a structured electronic file built to a defined data standard, so that software on both sides can validate, post and report it automatically. PDFs and paper will no longer be valid for in-scope transactions once your phase goes live.</p>

      <h2 style={H3}>2. The OpenPeppol 5-corner model</h2>
      <p>The UAE has adopted the international <strong>OpenPeppol</strong> framework in a “5-corner” configuration. In plain terms: you (corner 1) send the invoice to your Accredited Service Provider (corner 2); your provider transmits it over the Peppol network to your customer’s provider (corner 3), who delivers it to your customer (corner 4); and the Federal Tax Authority (corner 5) receives the reporting data. The path is two-way: the buyer’s provider checks the invoice and sends back an <strong>electronic confirmation</strong>, and the FTA confirms that it has the data. Both reach you through your own provider, so you know the invoice passed the checks and was reported, not just sent. It does not mean the buyer has agreed the amount. The invoice never travels as an email attachment — it moves as validated data between accredited providers.</p>

      <FiveCornerDiagram />

      <blockquote style={{ margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)', paddingLeft: 24, fontFamily: 'var(--aa-font-display)', fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)', textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700 }}>
        “An e-invoice is not a prettier PDF. It is data your systems exchange and the FTA can see.”
      </blockquote>

      <h2 style={H3}>3. What is in scope</h2>
      <p>The mandate covers <strong>business-to-business (B2B)</strong> and <strong>business-to-government (B2G)</strong> transactions — and it applies to both sides of each transaction: the supplier that issues, and the customer that receives. Sales to consumers (B2C) are outside the system for now. A business engaged only in such sales is also left out until the Minister decides otherwise (Article&nbsp;5(2) of Ministerial Decision 244 of 2025). The Decision doesn&rsquo;t say clearly what happens when that business buys from suppliers who must send e-invoices, so it should plan to receive them. A short list of transactions is excluded. Ministerial Decision No.&nbsp;269 of 2026 (issued 10&nbsp;December, announced 21&nbsp;December&nbsp;2026, in force on publication in the Official Gazette) rewrote the list in Article&nbsp;4(1) of Ministerial Decision 243 of 2025. It now covers:</p>
      <ul>
        <li>government transactions in a sovereign capacity that are not in competition with the private sector;</li>
        <li>international airline passenger transport where an electronic ticket is issued, and the airline’s ancillary passenger services where an Electronic Miscellaneous Document is issued;</li>
        <li>international air cargo where an airway bill is issued, for 24 months from the date the e-invoicing system becomes effective;</li>
        <li>VAT-exempt financial services, including those zero-rated under Article&nbsp;42 of the VAT Executive Regulation;</li>
        <li>transactions between members of the same VAT tax group, for 24 months from 1&nbsp;January&nbsp;2027;</li>
        <li><strong>new:</strong> the duties a board member performs for that board or its committees, in a government entity or a private-sector establishment;</li>
        <li><strong>now explicit:</strong> business transactions by an individual who is not a Taxable Person;</li>
        <li><strong>new:</strong> imports through a VAT-registered import agent (Article&nbsp;50 of the VAT Executive Regulation), with the agent’s related fees, where the customs value is AED&nbsp;1,000 or less and the goods clear customs by 30&nbsp;June&nbsp;2027;</li>
        <li>any other transaction the Minister determines.</li>
      </ul>
      <p><a href={pathForInsight('md-269-e-invoicing-exclusions')} onClick={(e) => { e.preventDefault(); onNav('insight', 'md-269-e-invoicing-exclusions'); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>The three new exclusions in Ministerial Decision 269, in detail →</a></p>
      <p>Businesses in those sectors should take specific advice. The rules apply across the UAE — including free zone companies — based on annual revenue thresholds, under Ministerial Decisions 243 and 244 of 2025 (as amended in 2026) issued by the Ministry of Finance.</p>

      <h2 style={H3}>4. Why the UAE is doing this</h2>
      <p>Structured e-invoicing gives the tax authority near-real-time visibility of transactions, reduces VAT leakage and fraud, and cuts the manual effort of matching invoices on both sides. For compliant businesses the upside is real: fewer disputes, faster reconciliation, and a clean audit trail that already lines up with what the FTA holds.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>The short version</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>An e-invoice is structured data, not a PDF.</li>
          <li>It is exchanged through Accredited Service Providers on the Peppol network, with the FTA as a reporting corner.</li>
          <li>B2B and B2G are mandatory; B2C is outside for now; free zones are included.</li>
        </ul>
      </div>

      <EInvoiceCTA onNav={onNav} />
      <EInvoiceGuideLinks onNav={onNav} current="uae-e-invoicing-explained" />
    </div>
  );
}

// The phased deadlines as a literal road: a snake path from TODAY (bottom
// left) to the fully-phased flag (top right), with each ASP-appointment and
// go-live date as a stop. Token hexes, since SVG attributes can't read CSS
// custom properties; scroll wrapper keeps phones legible.
function DeadlinesRoadmap() {
  const date = { fontSize: 13, fontWeight: 700, fill: '#176E93', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.04em' };
  const cap = { fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' };
  const ROAD = 'M 40 120 L 620 120 Q 690 120 690 189 Q 690 258 620 258 L 120 258 Q 50 258 50 327 Q 50 396 120 396 L 648 396';
  const Stop = ({ x, y }) => (
    <g>
      <circle cx={x} cy={y} r={9} fill="#fff" stroke="#176E93" strokeWidth="2.5" />
      <circle cx={x} cy={y} r={3.5} fill="#00B0F0" />
    </g>
  );
  return (
    <figure style={{ margin: '36px 0 40px' }}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 480"
          role="img"
          aria-label="Roadmap of the UAE e-invoicing deadlines drawn as a road. The road starts with a readiness check and ASP shortlist. Stop 1: 30 October 2026, now passed, the date by which Phase 1 businesses with revenue of 50 million dirhams or more had to appoint their Accredited Service Provider. Stop 2: 1 January 2027, Phase 1 goes live for large businesses. Stop 3: 31 March 2027, Phase 2 businesses under 50 million and Phase 3 government entities must appoint their ASP. Stop 4: 1 July 2027, Phase 2 goes live for businesses under 50 million dirhams. Stop 5: 1 October 2027, Phase 3 goes live for government entities, and all mandate phases are live."
          style={{ display: 'block', width: '100%', minWidth: 560, height: 'auto' }}
        >
          {/* Road + centre line */}
          <path d={ROAD} fill="none" stroke="#1A1A2E" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
          <path d={ROAD} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="12 10" opacity="0.85" />

          {/* Direction chevrons (top runs left-to-right, middle right-to-left, bottom left-to-right) */}
          <polyline points="446,113 453,120 446,127" fill="none" stroke="#fff" strokeWidth="2" opacity="0.9" />
          <polyline points="414,251 407,258 414,265" fill="none" stroke="#fff" strokeWidth="2" opacity="0.9" />
          <polyline points="466,389 473,396 466,403" fill="none" stroke="#fff" strokeWidth="2" opacity="0.9" />

          {/* TODAY — start of the road */}
          <circle cx="60" cy="120" r="9" fill="#00B0F0" />
          <circle cx="60" cy="120" r="3.5" fill="#fff" />
          <text x="24" y="66" style={{ ...date, fill: '#1A1A2E' }}>TODAY</text>
          <text x="24" y="82" style={cap}><tspan x="24">Readiness check &amp;</tspan><tspan x="24" dy="14">ASP shortlist</tspan></text>

          {/* 30 Oct 2026 — Phase 1 appoint ASP */}
          <Stop x={300} y={120} />
          <text x="300" y="66" textAnchor="middle" style={date}>30 OCT 2026</text>
          <text x="300" y="82" textAnchor="middle" style={cap}><tspan x="300">Phase 1 · AED 50M+</tspan><tspan x="300" dy="14">appoint your ASP</tspan></text>

          {/* 1 Jan 2027 — Phase 1 go-live */}
          <Stop x={560} y={120} />
          <text x="560" y="66" textAnchor="middle" style={date}>1 JAN 2027</text>
          <text x="560" y="82" textAnchor="middle" style={cap}><tspan x="560">Phase 1 go-live —</tspan><tspan x="560" dy="14">large businesses</tspan></text>

          {/* 31 Mar 2027 — Phases 2 & 3 appoint ASP */}
          <Stop x={560} y={258} />
          <text x="560" y="308" textAnchor="middle" style={date}>31 MAR 2027</text>
          <text x="560" y="324" textAnchor="middle" style={cap}><tspan x="560">Phases 2 &amp; 3 · appoint ASP</tspan><tspan x="560" dy="14">(under AED 50M + Government)</tspan></text>

          {/* 1 Jul 2027 — Phase 2 go-live */}
          <Stop x={240} y={258} />
          <text x="240" y="308" textAnchor="middle" style={date}>1 JUL 2027</text>
          <text x="240" y="324" textAnchor="middle" style={cap}><tspan x="240">Phase 2 go-live —</tspan><tspan x="240" dy="14">under AED 50M</tspan></text>

          {/* 1 Oct 2027 — Phase 3 go-live */}
          <Stop x={300} y={396} />
          <text x="300" y="440" textAnchor="middle" style={date}>1 OCT 2027</text>
          <text x="300" y="456" textAnchor="middle" style={cap}><tspan x="300">Phase 3 go-live —</tspan><tspan x="300" dy="14">Government entities</tspan></text>

          {/* Finish — checkered flag planted at the end of the road */}
          <line x1="640" y1="396" x2="640" y2="362" stroke="#1A1A2E" strokeWidth="2.5" />
          {[0, 1, 2, 3].map((c) => [0, 1].map((r) => (
            <rect key={`${c}-${r}`} x={640 + c * 8} y={362 + r * 8} width="8" height="8"
              fill={(c + r) % 2 === 0 ? '#1A1A2E' : '#fff'} stroke="#1A1A2E" strokeWidth="0.5" />
          )))}
          <text x="640" y="440" textAnchor="middle" style={{ ...date, fill: '#1A1A2E' }}>FULLY PHASED</text>
          <text x="640" y="456" textAnchor="middle" style={cap}>All mandate phases live</text>
        </svg>
      </div>
      <figcaption className="mono" style={{ fontSize: 11, color: 'var(--aa-steel)', marginTop: 10, letterSpacing: '0.06em' }}>
        THE ROAD TO UAE E-INVOICING — APPOINT-ASP AND GO-LIVE DEADLINES BY PHASE
      </figcaption>
    </figure>
  );
}

// The Small Business Relief road. Same visual language as DeadlinesRoadmap
// (charcoal tarmac, dashed centre line, dated stops) but telling a different
// story: the road was built to STOP at 31 Dec 2026, and MD 131/2026 paved three
// more years past that point. The original stretch and the extension are drawn
// as two separate paths so the new tarmac can carry the brand-blue casing —
// the extension has to be visible at a glance, that is the whole news.
// The exit ramp encodes the trap the article is really about: the AED 3m test
// looks at every period, and leaving the road is permanent.
function SBRRoadmap() {
  const date = { fontSize: 13, fontWeight: 700, fill: '#176E93', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.04em' };
  const cap = { fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' };
  const ORIG = 'M 60 150 L 580 150 Q 670 150 670 240 Q 670 330 580 330 L 205 330';
  const EXT  = 'M 205 330 Q 115 330 115 420 Q 115 510 205 510 L 655 510';
  const Stop = ({ x, y }) => (
    <g>
      <circle cx={x} cy={y} r={9} fill="#fff" stroke="#176E93" strokeWidth="2.5" />
      <circle cx={x} cy={y} r={3.5} fill="#00B0F0" />
    </g>
  );
  return (
    <figure style={{ margin: '36px 0 40px' }}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 600"
          role="img"
          aria-label="Small Business Relief drawn as a road. The road starts on 1 June 2023, when the relief became available for tax periods commencing on or after that date. Along the way, a warning: revenue of AED 3 million or less must hold in the relevant period and in every previous period — cross it once and you leave the road permanently, shown as an exit ramp with no return. The road originally stopped at 31 December 2026, shown as a barrier that has been lifted: Ministerial Decision 131 of 2026 removed that finish line. Beyond it, three more years of new road, ending at 31 December 2029, the last tax periods the relief covers."
          style={{ display: 'block', width: '100%', minWidth: 580, height: 'auto' }}
        >
          {/* ---- EXTENSION casing: brand-blue edge so the new stretch reads instantly */}
          <path d={EXT} fill="none" stroke="#00B0F0" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" opacity="0.28" />

          {/* ---- Tarmac */}
          <path d={ORIG} fill="none" stroke="#1A1A2E" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
          <path d={EXT} fill="none" stroke="#1A1A2E" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />

          {/* ---- Centre lines: white on the original, brand blue on the new stretch */}
          <path d={ORIG} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="12 10" opacity="0.85" />
          <path d={EXT} fill="none" stroke="#00B0F0" strokeWidth="2.5" strokeDasharray="12 10" />

          {/* Direction chevrons */}
          <polyline points="420,143 427,150 420,157" fill="none" stroke="#fff" strokeWidth="2" opacity="0.9" />
          <polyline points="400,323 393,330 400,337" fill="none" stroke="#fff" strokeWidth="2" opacity="0.9" />
          <polyline points="470,503 477,510 470,517" fill="none" stroke="#00B0F0" strokeWidth="2" />

          {/* ---- START: 1 Jun 2023 */}
          <circle cx="60" cy="150" r="9" fill="#00B0F0" />
          <circle cx="60" cy="150" r="3.5" fill="#fff" />
          <text x="26" y="96" style={{ ...date, fill: '#1A1A2E' }}>1 JUN 2023</text>
          <text x="26" y="112" style={cap}><tspan x="26">Relief available from periods</tspan><tspan x="26" dy="14">commencing on or after this date</tspan></text>

          {/* ---- The AED 3m exit ramp — leave once and you cannot rejoin */}
          <path d="M 405 150 Q 445 150 455 108" fill="none" stroke="#C2410C" strokeWidth="13" strokeLinecap="round" opacity="0.55" strokeDasharray="9 7" />
          <g>
            <circle cx="459" cy="98" r="8.5" fill="#fff" stroke="#C2410C" strokeWidth="2.5" />
            <text x="459" y="102" textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: '#C2410C', fontFamily: 'inherit' }}>!</text>
          </g>
          <text x="478" y="88" style={{ ...date, fontSize: 11.5, fill: '#C2410C' }}>ABOVE AED 3M?</text>
          <text x="478" y="103" style={{ ...cap, fill: '#9A3412' }}><tspan x="478">Any single period since Jun 2023</tspan><tspan x="478" dy="13">takes you off — and there is no</tspan><tspan x="478" dy="13">slip road back on.</tspan></text>

          {/* ---- The lifted barrier at the OLD finish line, 31 Dec 2026 */}
          <g>
            {/* post */}
            <rect x="199" y="296" width="6" height="30" rx="2" fill="#6E7887" />
            {/* boom, raised */}
            <g transform="rotate(-58 202 300)">
              <rect x="202" y="295" width="86" height="9" rx="3" fill="#fff" stroke="#6E7887" strokeWidth="1.5" />
              <rect x="216" y="295" width="18" height="9" fill="#C2410C" opacity="0.75" />
              <rect x="252" y="295" width="18" height="9" fill="#C2410C" opacity="0.75" />
            </g>
            {/* little arc showing it swinging up */}
            <path d="M 232 292 Q 244 268 226 250" fill="none" stroke="#00B0F0" strokeWidth="1.6" strokeDasharray="3 4" />
            <polyline points="222,254 226,249 231,252" fill="none" stroke="#00B0F0" strokeWidth="1.6" />
          </g>
          <Stop x={205} y={330} />
          <text x="258" y="372" style={date}>31 DEC 2026</text>
          <text x="258" y="388" style={cap}>
            <tspan x="258">The road used to stop here</tspan>
            <tspan x="258" dy="14" style={{ fill: '#00B0F0', fontWeight: 700 }}>MD 131 of 2026 lifted the barrier</tspan>
          </text>

          {/* ---- "+3 YEARS" flag over the new stretch */}
          <g>
            <rect x="286" y="452" width="150" height="30" rx="4" fill="#00B0F0" />
            <text x="361" y="472" textAnchor="middle"
              style={{ fontSize: 14, fontWeight: 700, fill: '#1A1A2E', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.08em' }}>
              +3 YEARS
            </text>
            <path d="M 361 482 L 361 494" stroke="#00B0F0" strokeWidth="2.5" />
          </g>
          <text x="361" y="556" textAnchor="middle" style={cap}>Newly paved by Ministerial Decision 131 of 2026</text>

          {/* ---- FINISH: 31 Dec 2029 */}
          <line x1="648" y1="510" x2="648" y2="474" stroke="#1A1A2E" strokeWidth="2.5" />
          {[0, 1, 2, 3].map((c) => [0, 1].map((r) => (
            <rect key={`${c}-${r}`} x={648 + c * 8} y={474 + r * 8} width="8" height="8"
              fill={(c + r) % 2 === 0 ? '#1A1A2E' : '#fff'} stroke="#1A1A2E" strokeWidth="0.5" />
          )))}
          <text x="655" y="452" textAnchor="middle" style={{ ...date, fill: '#1A1A2E' }}>31 DEC 2029</text>
          <text x="655" y="468" textAnchor="middle" style={cap}>Last periods covered</text>
        </svg>
      </div>
      <figcaption className="mono" style={{ fontSize: 11, color: 'var(--aa-steel)', marginTop: 10, letterSpacing: '0.06em' }}>
        SMALL BUSINESS RELIEF — THE ROAD, NOW PAVED THREE YEARS FURTHER (MD 131 OF 2026)
      </figcaption>
    </figure>
  );
}

function EInvoiceDeadlinesBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        The UAE e-invoicing mandate is being rolled out in phases by annual revenue. For every business there are two dates that matter: the deadline to <strong>appoint an Accredited Service Provider (ASP)</strong>, and the <strong>go-live</strong> date from which structured e-invoicing becomes mandatory.
      </p>

      <h2 style={H3}>The phased timeline</h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table className="aa-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th scope="col">Phase · Who</th>
              <th scope="col" className="aa-num" style={{ whiteSpace: 'nowrap' }}>Appoint ASP by</th>
              <th scope="col" className="aa-num" style={{ whiteSpace: 'nowrap' }}>Go live by</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Phase 1</strong><br/>Businesses with revenue ≥ AED 50 million</td>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}>30 Oct 2026</td>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}>1 Jan 2027</td>
            </tr>
            <tr>
              <td><strong>Phase 2</strong><br/>Businesses with revenue &lt; AED 50 million</td>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}>31 Mar 2027</td>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}>1 Jul 2027</td>
            </tr>
            <tr>
              <td><strong>Phase 3</strong><br/>Government entities</td>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}>31 Mar 2027</td>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}>1 Oct 2027</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DeadlinesRoadmap />

      <h2 style={H3}>Why the ASP date matters more than it looks</h2>
      <p>The go-live date is the headline, but the appointment deadline is the one that bites. Appointing an ASP is not a same-day formality — you need to select a provider, contract, connect it to your ERP or accounting system, map your invoice fields and test end-to-end. Treat the ASP deadline as the start of the real work, not the finish line.</p>

      <h2 style={H3}>Which phase am I in?</h2>
      <p>Your phase follows your annual revenue. If you are at or above AED 50 million you are in Phase 1, with the earliest deadlines. Below AED 50 million places you in Phase 2. Government entities follow Phase 3. Free zone companies are included and follow the same revenue-based thresholds.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>What to do now</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>Confirm which phase your revenue puts you in.</li>
          <li>Work back from the ASP appointment deadline, not just go-live.</li>
          <li>Build in time for ERP integration and end-to-end testing.</li>
        </ul>
      </div>

      <EInvoiceCTA onNav={onNav} />
      <EInvoiceGuideLinks onNav={onNav} current="uae-e-invoicing-deadlines-phases" />
    </div>
  );
}

function ChoosingASPBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        Under the UAE mandate you cannot issue compliant e-invoices on your own — they must be transmitted through an <strong>Accredited Service Provider (ASP)</strong> accredited by the Ministry of Finance. Choosing the right one is the single most important decision in your readiness programme.
      </p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>You cannot issue a compliant UAE e-invoice on your own. It goes through an <strong>Accredited Service Provider</strong>, which validates it, sends it over Peppol and reports the data to the FTA.</li>
          <li><strong>One stage now: accredited.</strong> Ministerial Decision No.&nbsp;168 of 2026 removed the pre-approval stage from 1&nbsp;October&nbsp;2026. At the Ministry&rsquo;s 21&nbsp;December&nbsp;2026 update, 92 providers were accredited.</li>
          <li>Businesses with revenue of AED&nbsp;50&nbsp;million or more had to appoint one by <strong>30&nbsp;October&nbsp;2026</strong> and go live on 1&nbsp;January&nbsp;2027; everyone else appoints by 31&nbsp;March&nbsp;2027. Put the accreditation number in the contract.</li>
        </ul>
      </div>

      <h2 style={H3}>What an ASP actually does</h2>
      <p>In the 5-corner model, your ASP is the corner that turns your invoice data into a compliant structured document, validates it, transmits it over the Peppol network to your counterparty’s ASP, and reports the required data to the Federal Tax Authority. It sits between your accounting system and the official network — so its reliability becomes your reliability.</p>

      <h2 style={H3}>From two stages to one: Ministerial Decision 168 of 2026</h2>
      <p>Until 30 September 2026, Ministerial Decision No. 64 of 2025 ran two stages: <strong>pre-approval</strong>, after which a provider could already sign and onboard clients on condition that it went on to be accredited, and full <strong>accreditation</strong>, granted after complete technical and operational testing. Providers blurred the two in their marketing. <strong>Ministerial Decision No. 168 of 2026</strong>, in force from 1 October 2026, repealed MD 64 of 2025 and its amendments and removed the pre-approval stage: a provider must now complete assessment and testing before it is accredited at all. Providers that had been pre-approved had 30 days from 1 October to complete; otherwise their preliminary approval ended. The flexibility that MD 56 of 2026 had added &mdash; building on third-party Peppol products and outsourcing parts of the service &mdash; was kept. The practical point for you is simpler than it was: if a provider is not on the accredited register, it cannot be your ASP.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, margin: '28px 0 8px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>Why your contract should care</div>
        <p style={{ margin: 0, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.65 }}>
          The Ministry publishes the <strong>accredited register</strong> under Article 13 of Ministerial Decision No. 168 of 2026: at its 21 December 2026 update it listed 92 providers, each with an accreditation number. Ask the provider you are talking to for its number, check it against the register, and write it into the engagement &mdash; with exit and migration rights, at no penalty to you, if the provider loses its accreditation. A provider that fails at the technical stage must be their problem, not yours on go-live morning. Have a lawyer review the engagement terms before you sign.
        </p>
        <p style={{ margin: '14px 0 0', fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.65 }}>
          <strong>Where to check, in practice:</strong> the public register is the MoF’s accredited service providers page at <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/" target="_blank" rel="noopener" style={{ color: 'var(--aa-cyan-text)', fontWeight: 600 }}>mof.gov.ae</a>, which carries the accredited list with each provider’s accreditation number. It is dated at the top; check the date before you rely on it.</p>
      </div>

      <h2 style={H3}>The accredited list, for reference</h2>
      <p>The Ministry’s register as at its <strong>21 December 2026</strong> update — <strong>92 accredited providers</strong>, alphabetical, names as published by the MoF. The Ministry updates the page as providers are accredited, so treat this as a snapshot and confirm a provider’s current status and accreditation number on the <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/" target="_blank" rel="noopener" style={{ color: 'var(--aa-cyan-text)', fontWeight: 600 }}>MoF page</a> before you sign anything.</p>
      <div style={{ border: '1px solid var(--aa-rule)', background: '#fff', padding: '20px 24px', margin: '20px 0 8px' }}>
        <ol style={{ margin: 0, paddingLeft: 22, columns: '2 240px', columnGap: 40, fontSize: 13.5, color: 'var(--aa-charcoal)', lineHeight: 1.9 }}>
          {[
            'Abcore Technology - L.L.C - S.P.C',
            'Advintek Consulting Services LLC',
            'Amazon Web Services EMEA SARL (Branch)',
            'Ardentax IT Solutions - FZCO',
            'Avalara Gulf Technologies LLC',
            'Azdan Business Analytics',
            'Azentio Software Orion (Middle East) FZ-LLC',
            'BBIT Accqrate Technology FZCO',
            'BDO Digital Solutions FZ-LLC',
            'Bee Aura Tech FZ LLC',
            'Casim L.L.C-FZ',
            'Chaturvedi Software House L.L.C',
            'Citytech Software DMCC',
            'Cloud Consulting LLC-FZ (DocFlow)',
            'Comarch Middle East FZ LLC',
            'Complyance Electronics L.L.C',
            'Covoro AI – FZCO',
            'Cygnet Digital IT Solution L.L.C',
            'Dariba Technologies LLC',
            'Data Hub Integrated Solutions Moro LLC',
            'Defmacro Software DMCC (ClearTax)',
            'Deloitte & Touche - M E',
            'Dofort Biztech L.L.C',
            'DP World Digital GCC FZE',
            'Ecosio Emea Information Technology Services - FZCO',
            'EDICOM Middle East Services',
            'ELITE COMPUTER SYSTEMS AND SOFTWARE DESIGNING - L.L.C',
            'EY Consulting LLC',
            'Flick Network L.L.C',
            'Focus Softnet',
            'Fonoa Gulf Technology Services LLC',
            'Fyient Line Technology LLC',
            'Fynamics Techno Solutions – FZCO',
            'Gaambit Global Audit & Advisory Services LLC',
            'Global Experts of Information Technology Consultants',
            'GSS Management Consultancy',
            'GURUSOFT HUB IT SOLUTIONS L.L.C',
            'Hamt Information Technology L.L.C (EVATRA)',
            'Hamwi Computer Software',
            'Infinite IT Solutions FZCO',
            'Infocus Technologies L.L.C-FZ',
            'Information Dynamics LLC',
            'InvoiceNow biz - F.Z.C',
            'InvoiceQ For Information Technology Limited',
            'KASA Advisory Services',
            'KGRN Chartered Accountants',
            'KPI Suitetech DMCC',
            'LightIdea Information Technology L.L.C',
            'Mac & Ross Chartered Accountants LLC',
            'Marmin AI Software Design LLC',
            'MARS IT Solutions L.L.C - FZ',
            'McBitss Technologies CO LLC SOC',
            'Microvista Technologies LLC',
            'Moore JFC Consulting LLC',
            'Namiri Technology Services L.L.C',
            'New Age Software Limited',
            'Osmena Information Technology L.L.C',
            'Orchida Soft Computer Systems LLC',
            'Oxinus Holding Limited',
            'PACT Software Services LLC',
            'Pagero Gulf FZ-LLC',
            'Platform ACube Technologies LLC (A-Cube)',
            'Qvalia Technologies',
            'Ravera EInvoicing Services - FZCO',
            'Resilience Tax Consultant LLC',
            'RTC Novatech Solutions',
            'SAP Middle East & North Africa LLC',
            'Samsotech LLC',
            'Skill Quotient Technologies',
            'SNB Accounting Management & Tax Consultancy LLC',
            'Spendconsole FZ LLC',
            'SunTec (Xelerate) Business Solutions DMCC',
            'Suntech Business Solutions DMCC',
            'Tally Software Solutions FZCO',
            'TAXILLA FINOPS 360 – FZCO',
            'Tax Star L.L.C-FZ',
            'Taxlabs.ai',
            'Techventures Information Technology Services',
            'TronStride FZC',
            'UHY James Advisory LLC',
            'Unified SSK Information Technology L.L.C',
            'UTC Information Technology Network Services Co. L.L.C.',
            'VATit Consultant Gulf Ltd',
            'Veutel International FZC LLC',
            'Victorian Fin Technology L.L.C',
            'Vostok Trading LLC',
            'Wafeq FZ-LLC',
            'Web Masters LLC',
            'Webtel Technologies solutions- FZCO',
            'Young Global Technologies L.L.C-FZ',
            'Zennovate IT Solutions',
            'Zoho Software Trading LLC',
          ].map((n) => <li key={n}>{n}</li>)}
        </ol>
      </div>
      <p style={{ fontSize: 13, color: 'var(--aa-steel)', lineHeight: 1.6, margin: '10px 0 0' }}>
        Source: UAE Ministry of Finance, eInvoicing Accredited Service Providers, as published on 21 December 2026. At the 12 October 2026 update the register showed 65 accredited providers and five pre-approved; all five are now accredited. Listing here is a reference, not an endorsement or recommendation of any provider — suitability depends on your systems, volumes and transaction profile.
      </p>

      <h2 style={H3}>Questions to ask before you sign</h2>
      <ul style={{ margin: '8px 0 0', paddingLeft: 20, lineHeight: 1.7 }}>
        <li><strong>Accreditation status.</strong> Is the provider on the Ministry of Finance accredited register, and what is its accreditation number? Ask to see it confirmed, not implied, and have your contract reflect the answer.</li>
        <li><strong>Integration with your system.</strong> Does it have a tested connector for your ERP or accounting software (Tally, Zoho, SAP, Microsoft Dynamics, Oracle, QuickBooks, etc.), or will integration be custom work?</li>
        <li><strong>Coverage.</strong> Can it handle your full transaction profile — credit notes, multi-currency, partial deliveries, high volumes?</li>
        <li><strong>Support and SLAs.</strong> What happens when a transmission fails at month-end? What are the response times and uptime guarantees?</li>
        <li><strong>Data handling.</strong> Where is your invoice data stored and processed, and how is it protected?</li>
        <li><strong>Commercials.</strong> Is pricing per-document, per-user or flat — and how does it scale as your volume grows?</li>
      </ul>

      <blockquote style={{ margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)', paddingLeft: 24, fontFamily: 'var(--aa-font-display)', fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)', textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700 }}>
        “Your ASP becomes part of your control environment. Choose it like one.”
      </blockquote>

      <h2 style={H3}>Already appointed? Before 1 January 2027</h2>
      <p>For Phase&nbsp;1 businesses &mdash; revenue of AED&nbsp;50&nbsp;million or more &mdash; the appointment was due by 30&nbsp;October and go-live is 1&nbsp;January&nbsp;2027. The weeks in between are where most problems surface:</p>
      <ul style={{ margin: '8px 0 0', paddingLeft: 20, lineHeight: 1.7 }}>
        <li><strong>Confirm the status in writing.</strong> Accredited, with its accreditation number on the register &mdash; and what your contract says happens if the provider loses its accreditation.</li>
        <li><strong>Map every invoice type you issue.</strong> Tax invoices, credit notes, self-billed and reverse-charge documents, exports and zero-rated supplies, each mapped to the data the system will require.</li>
        <li><strong>Clean your master data.</strong> Customer and supplier TRNs, addresses and identifiers are what most rejections turn on.</li>
        <li><strong>Test end to end before go-live.</strong> Issue, receive, reject and correct, using real documents from your own ledger.</li>
        <li><strong>Agree who watches the rejections.</strong> Someone has to own the exceptions queue from the first day, not just the provider.</li>
      </ul>
      <p style={{ fontSize: 14, color: 'var(--aa-charcoal-800)', margin: '14px 0 0' }}>We do not sell or resell an e-invoicing platform. Our part is the independent side of the decision: shortlisting providers against your transaction profile, reviewing the contract and testing the set-up.</p>

      <h2 style={H3}>Appoint early, test early</h2>
      <p>Accreditation, contracting and integration take time, and ASPs will get busier as deadlines approach. Appointing early gives you room to run a proper test cycle before go-live — which is where most problems surface. We help clients shortlist ASPs against their transaction profile and validate the set-up independently.</p>

      <EInvoiceCTA onNav={onNav} />
      <EInvoiceGuideLinks onNav={onNav} current="choosing-accredited-service-provider-asp" />
    </div>
  );
}

function PrepareERPBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        E-invoicing is often framed as a tax change, but the work is mostly a <strong>data</strong> change. The required structured format only validates if the fields behind your invoices are complete and clean. Here is the practical groundwork that decides whether your go-live is smooth or painful.
      </p>

      <h2 style={H3}>1. Fix your master data first</h2>
      <p>Structured invoices are validated against required fields, so gaps that PDFs forgave will now fail. Before anything else, clean up the basics: your own and your customers’ Tax Registration Numbers (TRNs), legal names, addresses, and standardised item and tax codes. Duplicate or incomplete customer records are the most common cause of rejected invoices.</p>

      <h2 style={H3}>2. Map your fields to the required format</h2>
      <p>Every field the e-invoice standard requires has to come from somewhere in your ERP or accounting system. Map each one — invoice lines, tax categories, units, totals — to its source field, and identify the gaps where your system does not currently capture what the format expects. This mapping is the heart of the integration work with your ASP.</p>

      <h2 style={H3}>3. Cover the awkward transactions</h2>
      <p>Standard sales invoices are the easy case. Make sure your design also handles credit notes, discounts, multi-currency, partial deliveries, advance payments and any sector-specific documents you raise — these are where field mapping tends to break.</p>

      <h2 style={H3}>4. Test end-to-end before go-live</h2>
      <p>Run real-world invoices through the full path — your system to your ASP, transmitted and acknowledged — well before your mandatory date. Validate the exceptions, not just the happy path, and confirm how failures are surfaced and corrected. A test cycle that only proves the easy invoices is not a test cycle.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>Readiness checklist</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>TRNs, legal names and addresses verified for your business and your customers.</li>
          <li>Item and tax codes standardised across the ledger.</li>
          <li>Every required e-invoice field mapped to a source field.</li>
          <li>Credit notes and edge-case transactions designed in.</li>
          <li>End-to-end test cycle completed before go-live.</li>
        </ul>
      </div>

      <EInvoiceCTA onNav={onNav} />
      <EInvoiceGuideLinks onNav={onNav} current="prepare-erp-for-uae-e-invoicing" />
    </div>
  );
}

function CorporateTaxGuideBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        UAE Corporate Tax has applied since financial years beginning on or after 1&nbsp;June&nbsp;2023, under Federal Decree-Law No.&nbsp;47 of 2022. Nearly every business in the UAE — mainland or free zone, profitable or not — now has registration and filing obligations. Here is what actually applies, in plain English.
      </p>

      <h2 style={H3}>Who has to pay — and the 0% / 9% bands</h2>
      <p>Corporate Tax applies to businesses and commercial activities across the UAE. The headline rates are simple: <strong>0% on taxable income up to AED&nbsp;375,000</strong>, and <strong>9% on taxable income above AED&nbsp;375,000</strong>. The crucial point most owners miss: the AED&nbsp;375,000 threshold is a <em>rate band, not an exemption</em>. Being below it does not take you out of the system — you must still register, keep records, and file a return; you simply pay 0% on that first slice.</p>

      <h2 style={H3}>Registration — and the AED 10,000 penalty</h2>
      <p>Every taxable person must register for Corporate Tax with the Federal Tax Authority and obtain a Corporate Tax registration number, within the FTA&rsquo;s deadlines. Missing your registration deadline carries an <strong>AED&nbsp;10,000 late-registration penalty</strong>. There is relief: the FTA has waived that penalty where the business files its first Corporate Tax return (or annual declaration) <strong>within seven months of the end of its first tax period</strong>, rather than the usual nine. If you have not registered yet, this is the first thing to fix.</p>

      <blockquote style={{ margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)', paddingLeft: 24, fontFamily: 'var(--aa-font-display)', fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)', textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700 }}>
        &ldquo;Below AED 375,000 is a 0% rate, not an exemption. You still register, and you still file.&rdquo;
      </blockquote>

      <h2 style={H3}>Filing and payment — the nine-month rule</h2>
      <p>Corporate Tax is self-assessed and filed once per tax period. The return must be filed, and any tax paid, <strong>within nine months of the end of the tax period</strong>. For a business whose tax period is the 2026 calendar year, that means a deadline of 30&nbsp;September&nbsp;2027. There are no provisional or advance payments — one return, one payment, nine months after year-end. See our {link('service-corporate-tax', 'Corporate Tax compliance')} service for how we scope and file it.</p>

      <h2 style={H3}>Small Business Relief — now extended to 31 December 2029</h2>
      <p>If your revenue is <strong>AED&nbsp;3&nbsp;million or less</strong>, in this tax period and in every earlier one, you can elect for <strong>Small Business Relief</strong>: you are treated as having no taxable income for the period (you still register and file, but you do not compute or pay Corporate Tax). Two things to watch. First, it is an <em>election</em> — you have to claim it on the return. Second, it is still <strong>transitional</strong> — but the window just got three years longer: <strong>Ministerial Decision 131 of 2026</strong> (issued 29&nbsp;July&nbsp;2026) replaced the sunset with tax periods ending on or before <strong>31&nbsp;December&nbsp;2029</strong>. The AED&nbsp;3&nbsp;million threshold and the exclusions are unchanged. Plan for the first post-relief period anyway, because the step-up to normal computation is not automatic.</p>

      <h2 style={H3}>Free-zone businesses — the QFZP 0%</h2>
      <p>A Qualifying Free Zone Person can access a 0% rate on its <em>qualifying</em> income, while its other taxable income is taxed at 9% from the first dirham. The conditions — adequate substance in the zone, qualifying activities, the de&nbsp;minimis limit on non-qualifying revenue, and audited financials — are strict, and breaching them costs you the status for that period plus four more. We unpack the three traps we see most often in {link('service-tax-planning', 'tax planning')} engagements and in our companion guide on free-zone qualifying income.</p>

      <h2 style={H3}>Large multinationals — the 15% top-up tax</h2>
      <p>Separately, multinational groups with consolidated revenue of <strong>EUR&nbsp;750&nbsp;million or more in at least two of the four preceding financial years</strong> fall within the UAE&rsquo;s <strong>Domestic Minimum Top-up Tax (DMTT)</strong> — a 15% effective-rate floor aligned with the OECD&rsquo;s Pillar Two rules — for financial years starting on or after 1&nbsp;January&nbsp;2025 (Cabinet Decision No.&nbsp;142 of 2024). This does not affect SMEs, but groups near the threshold should model it early.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>Your next steps</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>Confirm you are registered and hold a Corporate Tax registration number.</li>
          <li>Mark your filing date — nine months after your tax-period end — in the calendar now.</li>
          <li>If revenue is ≤ AED 3M, decide on Small Business Relief — now available for periods ending to 31 Dec 2029.</li>
          <li>Free-zone? Re-test your QFZP conditions every period, not once a year.</li>
        </ul>
      </div>

      <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 32, fontStyle: 'italic' }}>
        Tax rules current as at February 2025; the filing date example, the Small Business Relief test and the free zone rate were corrected on 29 December 2026. This is general guidance, not a substitute for a formal engagement — confirm your position against the latest UAE Ministry of Finance / Federal Tax Authority sources, or talk to us.
      </p>

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{link('service-corporate-tax', 'UAE Corporate Tax compliance →')}</li>
          <li>{link('service-tax-planning', 'Corporate Tax planning & structuring →')}</li>
          <li><a href={pathForInsight('free-zone-qualifying-income')} onClick={(e) => { e.preventDefault(); onNav('insight', 'free-zone-qualifying-income'); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>Free zone qualifying income — three traps →</a></li>
        </ul>
      </div>
    </div>
  );
}

function VATGuideBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        VAT has applied in the UAE since 1&nbsp;January&nbsp;2018, under Federal Decree-Law No.&nbsp;8 of 2017. The standard rate is <strong>5%</strong>, and most businesses that buy and sell in the UAE are caught by it. Here is what registration, filing and recovery actually involve.
      </p>

      <h2 style={H3}>When you must register — AED 375,000 and AED 187,500</h2>
      <p>Registration is <strong>mandatory</strong> once your taxable supplies and imports exceed <strong>AED&nbsp;375,000</strong> over the previous 12 months, or you expect to cross it in the next 30 days. You may register <strong>voluntarily</strong> once your supplies or taxable expenses pass <strong>AED&nbsp;187,500</strong> — often worth it for start-ups that want to recover input VAT on set-up costs. Missing the mandatory deadline carries an <strong>AED&nbsp;10,000 late-registration penalty</strong>.</p>

      <h2 style={H3}>Filing — EmaraTax and the 28-day rule</h2>
      <p>VAT returns are filed online through the FTA&rsquo;s <strong>EmaraTax</strong> portal. Most businesses file quarterly; larger ones are assigned monthly periods. Whatever your cycle, the return must be filed and the net VAT paid <strong>by the 28th day of the month following the end of the tax period</strong>. You charge output VAT on your sales, recover input VAT on valid business expenses, and pay (or reclaim) the difference.</p>

      <blockquote style={{ margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)', paddingLeft: 24, fontFamily: 'var(--aa-font-display)', fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)', textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700 }}>
        &ldquo;Zero-rated and exempt look the same on a customer&rsquo;s invoice. They are opposites on your VAT return.&rdquo;
      </blockquote>

      <h2 style={H3}>Zero-rated vs exempt — the costliest confusion</h2>
      <p>This is where we re-paper the most positions. <strong>Zero-rated</strong> supplies are taxable at 0% — and crucially you can still <em>recover the input VAT</em> attributable to them. Examples include exports outside the GCC, international transport, and certain healthcare and education. <strong>Exempt</strong> supplies carry no VAT but <em>block input-VAT recovery</em> — examples include certain financial services, bare land, local passenger transport and residential leases. Misclassifying one as the other either overstates your reclaim or silently loses recoverable VAT.</p>

      <h2 style={H3}>Imports, designated zones and corrections</h2>
      <p>VAT on imported goods and services is generally accounted for under the <strong>reverse-charge mechanism</strong> — you self-account for it on your return rather than paying it at the border. Designated zones have their own treatment for goods. And if you find an error in a filed return, the amount decides how you correct it. If you underpaid by more than AED 10,000, you send a <strong>voluntary disclosure</strong> within 20 business days of finding out. If it is AED 10,000 or less, you correct it in your next VAT return, or by a voluntary disclosure within the same 20 business days if you have no return left to correct it in. See our {link('service-vat', 'VAT compliance')} service for how we register, prepare, review and file.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>Get VAT right</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>Track your rolling 12-month supplies against the AED 375,000 line.</li>
          <li>Diarise the 28th-of-the-month filing date for every period.</li>
          <li>Classify every revenue stream as standard / zero-rated / exempt at source.</li>
          <li>Keep valid tax invoices for every input-VAT claim.</li>
        </ul>
      </div>

      <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 32, fontStyle: 'italic' }}>
        Tax rules current as at March 2023; the voluntary threshold and how to correct an error in a return were corrected on 29 December 2026. This is general guidance, not a substitute for a formal engagement — confirm your position against the latest UAE Federal Tax Authority sources, or talk to us.
      </p>

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{link('service-vat', 'UAE VAT compliance →')}</li>
          <li>{link('service-corporate-tax', 'UAE Corporate Tax compliance →')}</li>
          <li><a href={pathForInsight('uae-corporate-tax-guide-sme')} onClick={(e) => { e.preventDefault(); onNav('insight', 'uae-corporate-tax-guide-sme'); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>UAE Corporate Tax: a complete guide →</a></li>
        </ul>
      </div>
    </div>
  );
}

function BookkeepingGuideBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>
        For years, bookkeeping in the UAE was optional housekeeping. Since VAT (2018) and Corporate Tax (2023), it is a <strong>legal requirement</strong> — your returns are only as defensible as the records behind them. Here is what good outsourced bookkeeping in Dubai actually looks like.
      </p>

      <h2 style={H3}>It is no longer optional — and the records must last</h2>
      <p>Both regimes require you to keep proper books and supporting documents. VAT records must generally be retained for <strong>five years</strong> (15 for real estate), and Corporate Tax records for <strong>seven years</strong> after the end of the tax period. Reconstructing a year of transactions the week before a deadline is how penalties and overpaid tax happen.</p>

      <h2 style={H3}>What proper bookkeeping covers</h2>
      <p>Day-to-day recording of every transaction; <strong>bank and ledger reconciliations</strong> so the books tie to reality; a disciplined <strong>monthly close</strong> rather than a year-end scramble; management accounts you can actually run the business on; and records structured to be <strong>VAT- and Corporate-Tax-ready</strong> from the start. We deliver all of this against a documented controls framework — see {link('service-bookkeeping', 'outsourced accounting')}.</p>

      <blockquote style={{ margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)', paddingLeft: 24, fontFamily: 'var(--aa-font-display)', fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)', textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700 }}>
        &ldquo;Your VAT and Corporate Tax returns are only as defensible as the books behind them.&rdquo;
      </blockquote>

      <h2 style={H3}>Cloud accounting — Tally, Zoho, QuickBooks, Xero</h2>
      <p>Modern bookkeeping runs on cloud platforms — Tally, Zoho Books, QuickBooks and Xero are all common in the UAE. The right choice depends on your transaction volume, VAT complexity and reporting needs; what matters more is that it is set up correctly, reconciled monthly, and mapped cleanly to your VAT and Corporate Tax positions.</p>

      <h2 style={H3}>Outsource or hire in-house?</h2>
      <p>A full-time bookkeeper is a fixed cost with single-person key-man risk and no built-in review. Outsourcing gives you a reviewed close, continuity, and senior oversight for a fraction of a salaried hire — and it scales with you. For most SMEs and growing groups, outsourced bookkeeping with a clear monthly cadence is the better economics. Our pricing is customised to your scope — there is no one-size-fits-all rate.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>What to insist on</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>A monthly close with bank reconciliations, not a year-end catch-up.</li>
          <li>Records kept VAT- and Corporate-Tax-ready, retained 5–7 years, or 15 for real estate.</li>
          <li>A second-person review on the numbers before they leave the building.</li>
          <li>Management accounts you can actually make decisions from.</li>
        </ul>
      </div>

      <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 32, fontStyle: 'italic' }}>
        General guidance, current as at September 2023; the 15 years for real estate records were added on 29 December 2026 — confirm any tax record-keeping specifics against the latest UAE FTA / Ministry of Finance sources, or talk to us.
      </p>

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{link('service-bookkeeping', 'Outsourced bookkeeping & accounting →')}</li>
          <li>{link('service-financial-statements', 'IFRS financial statements →')}</li>
          <li>{link('service-vat', 'VAT compliance →')}</li>
        </ul>
      </div>
    </div>
  );
}

// Shared helpers for the shorter historical posts.
const artLink = (onNav, page, label) => (
  <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
    style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
);
const artInsightLink = (onNav, slug, label) => (
  <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
    style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
);
const artNote = (text) => (
  <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 32, fontStyle: 'italic' }}>{text}</p>
);

function CorporateTaxComingBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>The UAE has confirmed it will introduce a federal Corporate Tax for financial years starting on or after 1&nbsp;June&nbsp;2023. For a country built on a no-tax reputation, this is a structural shift — and the businesses that prepare early will have the easiest first filing.</p>
      <h2 style={H3}>What has been announced</h2>
      <p>The headline rate is <strong>9%</strong> on taxable profits, with a <strong>0% band on the first AED&nbsp;375,000</strong> to protect small businesses and start-ups. Free-zone businesses that meet the qualifying conditions are expected to keep a preferential rate on qualifying income. Detailed rules will follow in the law and its decisions — but the direction is set.</p>
      <h2 style={H3}>What to do now, before it arrives</h2>
      <p>Three things are worth starting today: get your <strong>bookkeeping clean and current</strong> so you can compute taxable income when the time comes; review your <strong>group and free-zone structure</strong> while there is time to adjust; and map your <strong>related-party transactions</strong>, because transfer-pricing discipline will matter. None of this is wasted effort — it is good housekeeping regardless.</p>
      {artNote('Written in 2022 as the Corporate Tax regime was announced; rules have since been finalised. See our current UAE Corporate Tax guide for the position as enacted.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artInsightLink(onNav, 'uae-corporate-tax-guide-sme', 'UAE Corporate Tax: a complete guide →')}</li>
          <li>{artLink(onNav, 'service-corporate-tax', 'UAE Corporate Tax compliance →')}</li>
        </ul>
      </div>
    </div>
  );
}

function ManagementAccountsBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Statutory accounts tell you where you have been. Management accounts should help you decide where to go next — yet most owner-managers we meet only see numbers once a year, far too late to act on them.</p>
      <h2 style={H3}>What belongs in a monthly pack</h2>
      <p>A useful monthly pack is short and decision-oriented: a <strong>P&amp;L against budget</strong> with variances explained in plain language; a <strong>cash position and short forecast</strong>; <strong>receivables and payables ageing</strong> so nothing slips; and two or three <strong>KPIs</strong> that actually move your business. If a number does not change a decision, it does not need to be in the pack.</p>
      <h2 style={H3}>Cadence beats precision</h2>
      <p>A pack that lands by the tenth of the month, every month, is worth more than a perfect one that arrives in week four. Close quickly, reconcile properly, and review it as a team — the habit is where the value is.</p>
      {artNote('General guidance for UAE owner-managers; tailor the pack to your sector and stage.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-bookkeeping', 'Outsourced bookkeeping & management accounts →')}</li>
          <li>{artLink(onNav, 'service-cfo', 'CFO services →')}</li>
        </ul>
      </div>
    </div>
  );
}

function CashFlowBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>When revenue slows suddenly — as it has for many UAE businesses this year — the question stops being &ldquo;are we profitable?&rdquo; and becomes &ldquo;do we have cash next week?&rdquo;. Profit is an opinion; cash is a fact.</p>
      <h2 style={H3}>Build a 13-week cash forecast</h2>
      <p>The single most useful tool in a downturn is a rolling <strong>13-week cash flow</strong>: every expected receipt and payment, week by week, updated every week. It turns vague anxiety into a clear view of the tightest week ahead — and buys you time to act before it arrives.</p>
      <h2 style={H3}>Then protect the runway</h2>
      <p>With the forecast in hand: chase receivables actively, talk to suppliers early about terms, separate essential from deferrable spend, and keep your bank informed rather than surprised. Decisions made six weeks early are choices; the same decisions made in the tight week are emergencies.</p>
      {artNote('Written during the 2020 slowdown; the cash discipline holds in any downturn.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-cfo', 'CFO services — cash & treasury →')}</li>
          <li>{artLink(onNav, 'service-bookkeeping', 'Outsourced bookkeeping →')}</li>
        </ul>
      </div>
    </div>
  );
}

function ESRBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>The UAE Economic Substance Regulations are finished. <strong>Cabinet Decision No.&nbsp;98 of 2024</strong> amended Cabinet Decision No.&nbsp;57 of 2020 so that ESR applies only to financial years from <strong>1&nbsp;January&nbsp;2019 to 31&nbsp;December&nbsp;2022</strong>. If your financial year ended after 31&nbsp;December&nbsp;2022 you owe no ESR notification, no ESR report and no substance test.</p>

      <h2 style={H3}>What was cancelled</h2>
      <p>All three obligations fall away for financial years ending after 31&nbsp;December&nbsp;2022: the annual <strong>notification</strong>, the <strong>economic substance test</strong>, and the <strong>ESR report</strong>. The decision took effect on 2&nbsp;September&nbsp;2024 and was announced by the Ministry of Finance on 14&nbsp;October&nbsp;2024.</p>
      <p>Administrative penalties already issued for those later periods are <strong>cancelled</strong>, and the Ministry has said penalties already paid for them are to be <strong>refunded</strong>. If you were fined for a 2023 or 2024 financial year, that fine should no longer stand — it is worth checking your status on the Ministry of Finance portal rather than assuming it was written off automatically.</p>

      <h2 style={H3}>What still applies</h2>
      <p>ESR has not been erased retrospectively. Financial years from <strong>2019 through 2022</strong> remain in scope, and filings, assessments and penalties for those years stand. If you had a relevant activity in that window &mdash; banking, insurance, investment-fund management, lease-finance, headquarters, shipping, holding-company, intellectual-property, or distribution-and-service-centre business &mdash; those years can still be reviewed, and the supporting records still need to be retained.</p>

      <h2 style={H3}>Where the substance question went</h2>
      <p>Substance did not stop mattering; it moved. From 1&nbsp;June&nbsp;2023 the questions ESR used to ask &mdash; are the people, the decisions and the expenditure genuinely here? &mdash; are asked inside the Corporate Tax regime instead, under Federal Decree-Law No.&nbsp;47 of 2022. For a free-zone business the sharpest version of that test is whether it holds up as a Qualifying Free Zone Person, and for anyone with related-party dealings it is whether the pricing is defensible. Both are live, and both are examined.</p>

      {artNote('First published in September 2019 as ESR was introduced. Rewritten in August 2026 for the position after Cabinet Decision No. 98 of 2024. General information, not advice on your own position.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-corporate-tax', 'Corporate Tax & compliance →')}</li>
          <li>{artLink(onNav, 'service-transfer-pricing', 'Transfer pricing documentation →')}</li>
          <li>{artLink(onNav, 'service-tax-advisory', 'Tax advisory →')}</li>
        </ul>
      </div>
    </div>
  );
}

function VATPrimerBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>From 1&nbsp;January&nbsp;2018 the UAE introduced Value Added Tax at a standard rate of <strong>5%</strong>. For most businesses it is the first time tax has touched day-to-day operations — here is the first-principles version.</p>
      <h2 style={H3}>Who registers</h2>
      <p>Registration is mandatory once your taxable supplies cross <strong>AED&nbsp;375,000</strong> over twelve months, and voluntary above <strong>AED&nbsp;187,500</strong>. Once registered you charge 5% VAT on your taxable sales (output VAT) and can recover the VAT you pay on business costs (input VAT), paying the FTA the difference.</p>
      <ToolEmbed slug="vat-calculator" onNav={onNav} />
      <h2 style={H3}>Get the records right from day one</h2>
      <p>VAT lives or dies on documentation: issue compliant tax invoices, keep them, and record every transaction so your periodic return is a report, not a reconstruction. Businesses that set up clean books now will find every future return — and every future tax — far easier.</p>
      {artNote('A primer from 2018, the year VAT launched. For the current detail — EmaraTax filing, recovery and the zero-rated vs exempt distinction — see our full UAE VAT guide.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artInsightLink(onNav, 'uae-vat-guide-dubai', 'VAT in the UAE: the full guide →')}</li>
          <li>{artLink(onNav, 'service-vat', 'VAT compliance →')}</li>
        </ul>
      </div>
    </div>
  );
}

function BookkeepingFoundationBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>This is our first note as a new firm, and it is the principle everything else rests on: clean, reconciled books are not overhead. They are the foundation on which every financing, audit, valuation and — increasingly — tax position is built.</p>
      <h2 style={H3}>Why it matters more than it seems</h2>
      <p>When the books are right, every other question gets easier: a bank funds you faster, an auditor signs off cleaner, an investor trusts the numbers, and you make decisions on fact rather than feel. When they are wrong, every one of those becomes a scramble — usually at the worst possible moment.</p>
      <h2 style={H3}>The discipline we run on</h2>
      <p>Record promptly, <strong>reconcile to zero</strong>, close monthly, and have a second person review before numbers leave the building. It is unglamorous and it is the whole game. It is the standard we are founding this firm on, and the one we will hold to.</p>
      {artNote('Our founding note, December 2017. The discipline has not changed — only the regulations built on top of it.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-bookkeeping', 'Outsourced bookkeeping & accounting →')}</li>
          <li>{artInsightLink(onNav, 'outsourced-bookkeeping-dubai', 'Outsourced bookkeeping in Dubai →')}</li>
        </ul>
      </div>
    </div>
  );
}

function CostOfEquityBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Drop a US cost-of-equity into a GCC valuation and you will misprice the asset. The capital-asset-pricing inputs that travel from a textbook do not reflect where the business actually earns and bears risk. We build it up, component by component.</p>
      <h2 style={H3}>Start from the right risk-free rate</h2>
      <p>The risk-free rate should match the currency of the cash flows. For AED- or USD-pegged cash flows we anchor on a long US Treasury yield, then layer a <strong>country risk premium</strong> for the specific GCC market — not a blanket &ldquo;emerging markets&rdquo; figure. The peg matters: a dirham cash flow does not carry the same currency risk as a free-floating emerging-market currency.</p>
      <h2 style={H3}>Then the premia that actually apply</h2>
      <p>On top sit the <strong>equity risk premium</strong>, a <strong>size premium</strong> for smaller private companies, and a <strong>company-specific premium</strong> for concentration — single-customer, single-asset or key-person risk, which is common in family-owned GCC businesses. Each should be argued, not borrowed. A build-up you can defend line by line is worth more than a precise-looking number you cannot.</p>
      {artNote('General valuation guidance for UAE/GCC practitioners; calibrate every input to the specific asset and date.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-valuations', 'Business valuations →')}</li>
          <li>{artInsightLink(onNav, 'dcf-terminal-values-family-office', 'Why DCF terminal values are mispriced →')}</li>
        </ul>
      </div>
    </div>
  );
}

function DCFTerminalBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>In most discounted-cash-flow valuations, well over half the value sits in the terminal value — the period beyond the explicit forecast. So it is striking how often it is the least-examined number on the page, especially in UAE family-office holdings.</p>
      <h2 style={H3}>The growth assumption that quietly inflates value</h2>
      <p>A perpetual growth rate that exceeds long-run nominal GDP is a value machine that runs forever — and it is the single most common drift we re-test. Terminal growth should be modest, defensible, and consistent with the economics of the business at maturity, not an extrapolation of a good forecast year.</p>
      <h2 style={H3}>Make reinvestment consistent with growth</h2>
      <p>Growth is not free. If the terminal value assumes continued growth, it must also assume the reinvestment (capex and working capital) needed to fund it — otherwise the model creates cash from nothing. We check the implied return on capital in perpetuity, and prefer cross-checking the terminal value against an exit-multiple sanity test before relying on it.</p>
      {artNote('General valuation guidance; terminal-value assumptions must be set per asset and reviewed at each valuation date.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-valuations', 'Business valuations →')}</li>
          <li>{artLink(onNav, 'service-financial-modelling', 'Financial modelling →')}</li>
        </ul>
      </div>
    </div>
  );
}

function WorkingCapitalPegBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Two parties can agree a headline price and still fight over millions at completion. The battleground is almost always the <strong>working-capital peg</strong> — the closing mechanic that adjusts price for the working capital actually delivered on the day.</p>
      <h2 style={H3}>The peg is a normalised target, not a snapshot</h2>
      <p>The target (or &ldquo;peg&rdquo;) should be a <strong>normalised</strong> level of working capital — typically an average across a representative period that strips out one-offs and reflects the seasonality of the business. Set it off a single month-end and you bake in whatever distortion happened to sit on the balance sheet that day.</p>
      <h2 style={H3}>Define the line items before you sign</h2>
      <p>Most disputes are definitional: what counts as debt versus working capital, how accruals and provisions are treated, the cut-off, and the true-up timetable. In a cash-free, debt-free deal these definitions decide who keeps the cash. Agree them — in writing, with worked examples — in the SPA, not in a post-completion argument.</p>
      {artNote('General transaction guidance; closing mechanics should be drafted with deal counsel for the specific transaction.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-transaction-advisory', 'M&A support & due diligence →')}</li>
          <li>{artLink(onNav, 'service-valuations', 'Business valuations →')}</li>
        </ul>
      </div>
    </div>
  );
}

function TransferPricingBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>UAE Corporate Tax brought transfer pricing into everyday compliance. Transactions between <strong>related parties</strong> must now be priced at <strong>arm&rsquo;s length</strong> (Article 34), and payments to <strong>connected persons</strong> — owners, directors and their relatives — are deductible only up to their <strong>market value</strong> (Article 36). The Board needs to know what documentation those rules create.</p>
      <h2 style={H3}>The arm&rsquo;s-length principle, applied</h2>
      <p>Related-party transactions — management fees, intra-group loans, shared services, IP charges — must be priced as they would be between independent parties, supported by a recognised transfer-pricing method. Mispricing is not just an adjustment risk; it can shift taxable income between entities and draw FTA scrutiny.</p>
      <h2 style={H3}>What documentation is expected</h2>
      <p>Depending on group size and revenue, obligations escalate from a transfer-pricing <strong>disclosure form</strong> filed with the return, up to a full <strong>master file and local file</strong> for larger groups, where the company&rsquo;s own revenue is AED&nbsp;200&nbsp;million or more, or it belongs to a multinational group with AED&nbsp;3.15&nbsp;billion or more, under Ministerial Decision No.&nbsp;97 of 2023. A Board should expect, at minimum: a related-party transaction register, a documented pricing policy, and benchmarking support proportionate to the group&rsquo;s size — confirm the exact thresholds that apply to you.</p>
      {artNote('Corrected on 29 December 2026: the master file and local file thresholds are set by Ministerial Decision No. 97 of 2023. General guidance on UAE Corporate Tax transfer pricing; confirm current thresholds and filing requirements against the latest FTA guidance.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-tax-planning', 'Corporate Tax planning & structuring →')}</li>
          <li>{artInsightLink(onNav, 'uae-corporate-tax-guide-sme', 'UAE Corporate Tax: the full guide →')}</li>
        </ul>
      </div>
    </div>
  );
}

function ReconciliationBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>A reconciliation that &ldquo;closes to a tolerance&rdquo; is not reconciled — it is unreconciled by an amount someone decided to ignore. We hold the line at zero, and it is one of the most useful disciplines a finance function can adopt.</p>
      <h2 style={H3}>Why tolerances hide real problems</h2>
      <p>Small unexplained differences are not noise; they are usually a timing error, a duplicate, a missed entry or a control gap in miniature. Wave them through as &ldquo;within tolerance&rdquo; and you train the team to stop looking — and the small differences accumulate into a restatement waiting to happen.</p>
      <h2 style={H3}>How to clear a residual properly</h2>
      <p>When a reconciliation will not close, the discipline is to <strong>identify each component</strong> of the difference, not to plug it: list the reconciling items, age them, assign an owner, and resolve them to source. A residual that genuinely cannot be explained is escalated, not absorbed. Zero is not pedantry — it is the only number that proves you understand the account.</p>
      {artNote('A controls discipline we apply across engagements; adapt the escalation path to your organisation.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-internal-controls', 'Internal controls →')}</li>
          <li>{artLink(onNav, 'service-bookkeeping', 'Outsourced bookkeeping →')}</li>
        </ul>
      </div>
    </div>
  );
}

function ControlFrameworkBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Most control breaks we are called in to fix trace back to one event: an ERP migration. The new system goes live, and controls that were implicit in the old one quietly do not come across. A note on what has to survive the cutover.</p>
      <h2 style={H3}>Controls do not migrate themselves</h2>
      <p>Segregation of duties, approval limits, three-way matching, posting restrictions — these live in configuration and roles, not in the data you migrate. If they are not deliberately re-designed and re-tested in the new system, the migration silently loosens them. We map every key control to its new-system equivalent <em>before</em> go-live, not after the first bad month-end.</p>
      <h2 style={H3}>Protect data integrity at the boundary</h2>
      <p>The cutover itself is the highest-risk window: opening balances, master data and in-flight transactions all move at once. Reconcile the conversion to the legacy system, lock down access during the transition, and keep an auditable trail of what moved and how. Get the boundary right and the new controls hold; get it wrong and you spend a year chasing differences.</p>
      {artNote('A practitioner&rsquo;s note on control continuity through system change; scope the control set to your environment.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-internal-controls', 'Internal controls →')}</li>
          <li>{artLink(onNav, 'service-audit-support', 'Audit support →')}</li>
        </ul>
      </div>
    </div>
  );
}

function DesignatedZoneBody({ onNav }) {
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>VAT designated zones can feel like they sit outside VAT — until a movement of goods quietly turns into a taxable supply and the trail to prove otherwise is thin. The position is defensible; the documentation is what makes it so.</p>
      <h2 style={H3}>When &ldquo;outside scope&rdquo; becomes taxable</h2>
      <p>Goods within a designated zone can be treated as outside the scope of UAE VAT for certain supplies — but that treatment depends on the goods staying within the zone framework and being used for a qualifying purpose. Consume them, or move them into the mainland, and the supply can be reclassified as taxable. The treatment follows the <em>movement and use</em> of the goods, not the address on the invoice.</p>
      <h2 style={H3}>Keep the trail that proves the position</h2>
      <p>What protects you is evidence: entry and exit records, customs and transport documentation, and a clear link between each movement and its VAT treatment. If you cannot show where the goods went and why the treatment applied, expect the FTA to default to taxable. Build the trail as the goods move, not when the query lands.</p>
      {artNote('General VAT guidance on designated zones; confirm the current rules and your specific facts with the latest FTA guidance.')}
      <div style={{ marginTop: 24, borderTop: '1px solid var(--aa-rule)', paddingTop: 18 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{artLink(onNav, 'service-vat', 'VAT compliance →')}</li>
          <li>{artInsightLink(onNav, 'uae-vat-guide-dubai', 'VAT in the UAE: the full guide →')}</li>
          <li>{artInsightLink(onNav, 'taxp010-free-zone-designated-zone', 'Free zone or designated zone? FTA TAXP010 →')}</li>
        </ul>
      </div>
    </div>
  );
}

function IFRSStatementsBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Since Corporate Tax arrived, &ldquo;the accounts&rdquo; are no longer a private internal document — they are the basis of your tax return, your free-zone licence renewal, and your bank&rsquo;s credit decision. Knowing which standard applies, and what a complete set looks like, matters more than it used to.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>For Corporate Tax, <strong>IFRS</strong> is the default. IFRS for SMEs is allowed where revenue is AED&nbsp;50&nbsp;million or less, and the cash basis where it is AED&nbsp;3&nbsp;million or less (Ministerial Decision No.&nbsp;114 of 2023).</li>
          <li><strong>Audited statements</strong> are required, for tax periods from 1&nbsp;January&nbsp;2025, from a taxable person outside a tax group with revenue above AED&nbsp;50&nbsp;million and from every Qualifying Free Zone Person (Ministerial Decision No.&nbsp;84 of 2025). Many free zones also want them for licence renewal.</li>
          <li>A full set has five parts: financial position, profit or loss and other comprehensive income, changes in equity, cash flows, and the notes.</li>
        </ul>
      </div>

      <div style={{ margin: '22px 0 4px', padding: '14px 18px', borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', fontSize: 15, lineHeight: 1.6 }}>
        <strong>Looking for what changes in October 2026?</strong> The reporting and tax dates &mdash; Decision 13 supplier checks and the amended VAT Regulation from 1 October, the 30 October e-invoicing deadline, Decision 4 on how records are kept &mdash; are on one page, in order: <a href={pathForInsight('uae-tax-changes-october-2026')} onClick={(e) => { e.preventDefault(); onNav('insight', 'uae-tax-changes-october-2026'); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>UAE tax and reporting changes, October 2026 &rarr;</a>
      </div>

      <h2 style={H3}>Which accounting standard applies to you</h2>
      <p>Under Ministerial Decision No.&nbsp;114 of 2023, UAE Corporate Tax sets the accounting standards: <strong>IFRS</strong> is the default; <strong>IFRS for SMEs</strong> may be used where revenue does not exceed <strong>AED&nbsp;50&nbsp;million</strong>; and a <strong>cash basis</strong> of accounting is permitted where revenue does not exceed <strong>AED&nbsp;3&nbsp;million</strong>. Choosing the right basis early avoids restating later.</p>

      <h2 style={H3}>Who actually needs prepared (and audited) statements</h2>
      <p>Most businesses need a proper set of financial statements to compute taxable income for the FTA. Many <strong>free zones require audited financial statements</strong> each year for licence renewal. And banks, investors and counterparties will ask for them before they lend, invest or transact. Audited or not, statements that are prepared properly the first time save a scramble at every one of those moments.</p>
      <p>For Corporate Tax, <strong>Ministerial Decision No.&nbsp;84 of 2025</strong> sets who must prepare and maintain audited financial statements, for tax periods starting on or after 1&nbsp;January&nbsp;2025: a taxable person that is not a tax group and has revenue above <strong>AED&nbsp;50&nbsp;million</strong> in the tax period, and every <strong>Qualifying Free Zone Person</strong>. A tax group prepares audited special purpose financial statements in the form the FTA specifies. The Decision replaced Ministerial Decision No.&nbsp;82 of 2023, which still governs tax periods that began before 1&nbsp;January&nbsp;2025.</p>

      <blockquote style={{ margin: '40px 0', borderLeft: '2px solid var(--aa-cyan)', paddingLeft: 24, fontFamily: 'var(--aa-font-display)', fontSize: 26, lineHeight: 1.3, color: 'var(--aa-charcoal)', textTransform: 'uppercase', letterSpacing: '0.01em', fontWeight: 700 }}>
        &ldquo;Your financial statements are now the basis of your tax return, your licence renewal and your bank&rsquo;s decision — all at once.&rdquo;
      </blockquote>

      <h2 style={H3}>What a complete set contains</h2>
      <p>A full set under IFRS is more than a profit figure: a <strong>statement of financial position</strong> (balance sheet), a <strong>statement of profit or loss and other comprehensive income</strong>, a <strong>statement of changes in equity</strong>, a <strong>statement of cash flows</strong>, and the <strong>notes</strong> — accounting policies and the disclosures that make the numbers intelligible. Groups also need <strong>consolidation</strong>. The notes are where most preparation effort goes, and where most weak sets fall short.</p>

      <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 40 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>Get your statements right</div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
          <li>Confirm your basis — IFRS, IFRS for SMEs, or cash basis — against the revenue thresholds.</li>
          <li>Keep the books reconciled monthly so year-end preparation is assembly, not reconstruction.</li>
          <li>Check your free-zone licence for an annual audited-accounts requirement.</li>
          <li>Prepare the notes and disclosures, not just the primary statements.</li>
        </ul>
      </div>

      <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 32, fontStyle: 'italic' }}>
        Tax and reporting rules current as at October 2026. General guidance, not a substitute for a formal engagement — confirm your position against the latest UAE Ministry of Finance / Federal Tax Authority sources, or talk to us.
      </p>

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{link('service-financial-statements', 'IFRS financial statements preparation →')}</li>
          <li>{link('service-audit-support', 'Audit support →')}</li>
          <li>{link('service-bookkeeping', 'Outsourced bookkeeping →')}</li>
        </ul>
      </div>
    </div>
  );
}

function SBRExtendedBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Small Business Relief was written to expire. On 29&nbsp;July&nbsp;2026 the Ministry of Finance issued <strong>Ministerial Decision No.&nbsp;131 of 2026</strong>, which amends the relief&rsquo;s enabling decision and moves its end date out by three years &mdash; to tax periods ending on or before <strong>31&nbsp;December&nbsp;2029</strong>.</p>

      <h2 style={H3}>What actually changed</h2>
      <p>Exactly one clause. Article&nbsp;2(2) of Ministerial Decision No.&nbsp;73 of 2023 previously applied the revenue threshold to tax periods ending on or before 31&nbsp;December&nbsp;2026. It now reads: the threshold applies to tax periods commencing on or after 1&nbsp;June&nbsp;2023 and continues to apply to subsequent tax periods that <strong>end on or before 31&nbsp;December&nbsp;2029</strong>. The decision takes effect the day after publication.</p>

      <SBRRoadmap />

      <h2 style={H3}>What did not change</h2>
      <p>Everything else. The threshold is still <strong>AED&nbsp;3&nbsp;million of revenue</strong>, and it still has to hold in the relevant tax period <em>and</em> in every previous tax period &mdash; one year above AED&nbsp;3&nbsp;million closes the door permanently, extension or not. The relief is still unavailable to Qualifying Free Zone Persons and to constituent companies of multinational groups with consolidated revenue of <strong>AED&nbsp;3.15&nbsp;billion or more</strong> (Cabinet Decision No.&nbsp;44 of 2020 &mdash; the country-by-country reporting test, not the Pillar&nbsp;Two/DMTT one, which is a separate regime with its own threshold). And it is still an <strong>election</strong>, one you have to make in <em>every</em> tax period: you register, you file a return &mdash; a simplified one &mdash; and you claim the relief on it. Nothing about this is automatic, and a period filed without the election cannot be put right later.</p>

      <h2 style={H3}>What it is worth</h2>
      <p>For an eligible business the relief treats you as having <strong>no taxable income</strong> for the period. Against the 9% rate above the AED&nbsp;375,000 band, the arithmetic is easy: an SME with AED&nbsp;800,000 of taxable income would otherwise owe roughly AED&nbsp;38,000 a year. Three more years of relief is real money, and it lands with the certainty of a published decision rather than a hoped-for renewal.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Re-test eligibility on the prior-period rule, not just this year.</strong> Revenue is measured across every tax period since June&nbsp;2023. Businesses that grew through AED&nbsp;3&nbsp;million in 2024 or 2025 gain nothing from the extension.</li>
        <li><strong>Do not skip registration or filing.</strong> The relief removes the tax, not the obligations. Late registration still carries the AED&nbsp;10,000 penalty, and the return is still due within nine months of year-end.</li>
        <li><strong>Revisit any plan built around a 2026 cliff.</strong> Restructuring, timing of income, or a decision to leave the relief early may have been priced on the old sunset. That assumption is now three years out of date.</li>
        <li><strong>Free zone? It is a choice, not a combination.</strong> A Qualifying Free Zone Person cannot elect Small Business Relief. What changed is the calculation behind holding QFZP status at all: a free-zone business that does not meet those conditions is an ordinary taxable person, and can elect the relief if it is under AED&nbsp;3&nbsp;million. Three more years alters that arithmetic.</li>
        <li><strong>Keep the books that prove it.</strong> The election is only as good as the revenue records behind it &mdash; and the FTA can ask.</li>
      </ul>

      <h2 style={H3}>The wider read</h2>
      <p>Two amendments in under three months &mdash; on 10&nbsp;May&nbsp;2026 the Ministry moved the e-invoicing ASP deadline from 31&nbsp;July to 30&nbsp;October (Ministerial Decision 66 of 2026), and now this &mdash; point the same way: the UAE is willing to move dates when the compliance burden lands faster than the market can absorb it. That is worth remembering when planning against any transitional measure. Plan for the current law, not for the extension you hope arrives.</p>

      <p>If you want the eligibility test run properly against your own numbers, our {link('service-corporate-tax', 'Corporate Tax')} service does exactly that &mdash; and the estimator on that page now reflects the 2029 window.</p>
    </div>
  );
}

// Sequel to SBRExtendedBody. The announcement piece answers "what changed";
// this answers the question it provokes — "how do I prove I qualify?". Every
// citation here was verified against the primary instrument, not against the
// FTA's own guide, which still carries the superseded 2026 sunset.
function SBREvidenceBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Small Business Relief now runs to tax periods ending on or before 31&nbsp;December&nbsp;2029. The condition attached to it did not move: revenue of <strong>AED&nbsp;3&nbsp;million or less</strong> in the relevant tax period <em>and</em> in every previous one. The FTA&rsquo;s own guide puts the burden plainly &mdash; an electing business &ldquo;must be able to provide evidence to the FTA that their Revenue did not exceed the Small Business Relief threshold for all relevant Tax Periods&rdquo;. Three more years of relief is three more years of evidence.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>Small Business Relief now runs to tax periods ending on or before 31&nbsp;December&nbsp;2029, but revenue must be <strong>AED&nbsp;3&nbsp;million or less</strong> in the period and in every earlier tax period since June 2023.</li>
          <li>The threshold is <strong>never pro-rated</strong>: a short or a long first period still gets AED&nbsp;3&nbsp;million. Revenue includes asset-disposal proceeds, exempt dividends and foreign income; output VAT is left out.</li>
          <li>Keep the records Cabinet Decision No.&nbsp;74 of 2023 requires, including the papers behind the election, and a short note of why your Corporate Tax revenue differs from your VAT returns.</li>
        </ul>
      </div>

      <h2 style={H3}>Count your periods before you count your revenue</h2>
      <p>&ldquo;Every previous period&rdquo; sounds alarming until you work out how many you actually have. Corporate Tax applies to tax periods commencing on or after <strong>1&nbsp;June&nbsp;2023</strong>, so trading history before that is irrelevant to this test. What matters is your financial year-end.</p>
      <p>A December year-end business has its first tax period in 2024, so by the time it files for 2026 it is evidencing three periods. A 31&nbsp;March year-end started earlier, with a first period ending 31&nbsp;March&nbsp;2024. A company incorporated in 2025 has <em>one</em> period to evidence, not three. Establish the count first &mdash; a surprising number of eligibility arguments fall apart because someone tested the wrong years.</p>

      <h2 style={H3}>The first-period trap: nothing is pro-rated</h2>
      <p>This is the most expensive arithmetic error we see, and it runs in both directions. The FTA&rsquo;s public clarification on first tax periods states it without hedging: <em>&ldquo;Where the first Tax Period is longer or shorter than a 12-month period, there is no pro-rating of the various thresholds prescribed under the Corporate Tax Law, for example the Revenue threshold for Small Business Relief.&rdquo;</em></p>
      <p>So a seven-month first period still gets the full AED&nbsp;3&nbsp;million &mdash; businesses routinely and needlessly disqualify themselves by scaling it down to AED&nbsp;1.75&nbsp;million. And an eighteen-month first period also gets AED&nbsp;3&nbsp;million, <strong>not</strong> AED&nbsp;4.5&nbsp;million. Since a UAE company&rsquo;s first financial year can run anywhere from six to eighteen months, the year-end chosen at incorporation is quietly a Small Business Relief decision.</p>

      <h2 style={H3}>What &ldquo;revenue&rdquo; catches that your sales ledger will not</h2>
      <p>The test is <strong>revenue</strong>, not profit &mdash; gross, top-line, before a single cost. The working formula is simply <em>sales plus other income</em>, and &ldquo;other income&rdquo; is where eligibility usually dies:</p>
      <ul>
        <li><strong>Asset disposals count at their proceeds, not their gain.</strong> The FTA&rsquo;s own worked example has a business sell a shop for AED&nbsp;1.2&nbsp;million and cross the line at AED&nbsp;4,150,000 of revenue &mdash; permanently, on a transaction that may have made no profit at all.</li>
        <li><strong>Exempt income still counts as revenue.</strong> A UAE dividend is exempt from Corporate Tax and still lands in the revenue figure for this test.</li>
        <li><strong>Foreign income counts</strong> for a UAE company, wherever it arose.</li>
        <li><strong>Barter and related-party dealings</strong> are measured at market value, at arm&rsquo;s length.</li>
        <li><strong>Output VAT is excluded</strong> &mdash; it was never your revenue.</li>
      </ul>
      <p>A one-off disposal in year two is the classic way a business that trades comfortably under AED&nbsp;3&nbsp;million loses the relief for good.</p>

      <h2 style={H3}>Your VAT returns will not agree, and forcing them to is the mistake</h2>
      <p>Corporate Tax revenue and VAT-declared supplies are different measures and will differ legitimately &mdash; output VAT, dividends, disposal proceeds, foreign income, cash-basis timing, and mismatched period boundaries all pull them apart. The discipline is not to make the two numbers match. It is to hold a short written reconciliation explaining <em>why</em> they differ, prepared while you still remember.</p>
      <p>We have not seen anything from the FTA describing an automated cross-check between the two, and we would not tell you there is one. The reason to keep the reconciliation is simpler: a tax audit is notified only ten business days in advance, and under the Tax Procedures Law the burden of proving the accuracy of your return sits with <em>you</em>, not with the Authority.</p>

      <h2 style={H3}>The evidence file the law actually asks for</h2>
      <p>Here is the part almost every summary misses. The FTA&rsquo;s relief guide offers an illustrative list &mdash; bank statements, sales ledgers, till rolls &mdash; and says explicitly that the Corporate Tax record rules sit <em>on top of</em> the Tax Procedures Law. That underlying regulation is binding, and it asks for more.</p>
      <p><strong>Cabinet Decision No.&nbsp;74 of 2023</strong> requires every business to keep, as a minimum, a balance sheet and profit-and-loss account, a <strong>fixed asset register</strong>, a wages and salaries register, and inventory records. And then the clause nobody quotes: documents recording <em>&ldquo;any election, assessment, determination or calculation made&hellip; including the basis, or method of assessment, determination or calculation made.&rdquo;</em></p>
      <p>Read that against Small Business Relief and it is unambiguous. The election is an election. The AED&nbsp;3&nbsp;million test is a calculation. So the law requires you to keep, for every period, a record that the election was made <em>and</em> a note of how you computed revenue &mdash; which accounting basis, what you included, what you left out. A clean sales ledger with no written basis behind it does not discharge that.</p>
      <p>The fixed asset register earns its place too: it is precisely the document that evidences the disposal proceeds most likely to have broken the threshold.</p>
      <p>Below AED&nbsp;3&nbsp;million you may prepare accounts on the cash basis rather than accrual &mdash; a real choice, and one the FTA can challenge if the outcome is unreasonable. Because the regulation requires the basis to be recorded, switching it in the one year you would otherwise breach is both visible and challengeable. Write down the commercial reason at the time, not afterwards.</p>

      <h2 style={H3}>Seven years, not five</h2>
      <p>The general period is five years, and for Corporate Tax it is seven. The Tax Procedures regulation sets five <em>&ldquo;unless the Tax Law states otherwise&rdquo;</em> &mdash; and the Corporate Tax Law states otherwise, at <strong>seven years</strong>, expressly overriding it. Five is the right figure for VAT and Excise; for Corporate Tax, work to seven.</p>
      <p>The clock runs from the period the records relate to, and it extends: four further years if you are in dispute with the FTA, under audit, or were notified of an intended audit before the base period expired. Copies are acceptable instead of originals &mdash; but only if you can reproduce a legible copy within the period the FTA specifies, which can be as little as five business days. A lapsed accounting subscription or an unindexed folder of scans does not meet that standard.</p>
      <p>With the relief now running to 2029, the last electing period has to be evidenced into the mid-2030s. This is a decade-long filing discipline, not a year-end task.</p>

      <h2 style={H3}>If you own more than one company</h2>
      <p>First separate two situations that get muddled. A sole establishment holding three licences is <strong>one taxable person</strong>: you add the revenue together and file once. No anti-abuse analysis is needed &mdash; only arithmetic. Three separate LLCs are three taxable persons, and there is exactly one route by which the FTA can treat them as one for this purpose: <strong>Article&nbsp;6 of Ministerial Decision No.&nbsp;73 of 2023</strong>, the artificial-separation rule.</p>
      <p>The FTA is careful to protect legitimate structures, and says so: <em>&ldquo;There are legitimate circumstances in which a Business may separate its activities or choose to operate through separate entities.&rdquo;</em> Its own worked example of a franchised second cafe &mdash; same name, same branding, same supplier, customers unable to tell them apart &mdash; is <strong>not</strong> artificial separation, because the ownership is genuinely different. The distinguishing question is ownership and commercial substance, not whether the shopfronts look alike.</p>
      <p>Where it turns serious is intent. The Tax Procedures Law defines deliberately understating your revenue, or failing to consolidate related businesses in order to stay below a threshold, as <strong>tax evasion</strong> &mdash; a criminal matter, not an administrative one. We are not aware of any published FTA statement applying that provision to Small Business Relief by name, and we would not claim otherwise. But the direction of travel is not ambiguous, and &ldquo;we split it to stay under three million&rdquo; is not a sentence to say out loud.</p>

      <h2 style={H3}>What to do this month</h2>
      <ul>
        <li><strong>List your tax periods</strong> from your first one commencing on or after 1&nbsp;June&nbsp;2023, and put the revenue figure against each.</li>
        <li><strong>Rebuild each figure as sales plus other income</strong>, adding back disposal proceeds, dividends and foreign income. This is where breaches surface.</li>
        <li><strong>Write the basis note</strong> &mdash; one paragraph per period on how the figure was computed. The regulation asks for it and almost nobody has it.</li>
        <li><strong>Check the fixed asset register</strong> for any disposal in a period you claimed.</li>
        <li><strong>If you find a breach in a period you already elected</strong>, deal with it deliberately. The duty to correct is clear; the route runs through voluntary disclosure, and correcting before the FTA notifies an audit is materially better than after. Take advice on the mechanics before touching the filing.</li>
      </ul>

      {artNote('Sources: Ministerial Decision No. 131 of 2026 (the 2029 date); Ministerial Decision No. 73 of 2023; Federal Decree-Law No. 47 of 2022; Federal Decree-Law No. 28 of 2022 on Tax Procedures and Cabinet Decision No. 74 of 2023; FTA Corporate Tax Guide CTGSBR1 and Public Clarification CTP003. Note the FTA guide remains at its August 2023 version and still shows the superseded 2026 sunset — for the end date, the amending decision governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('small-business-relief-extended-2029', 'What changed: relief extended to 2029 →')}</li>
          <li>{link('service-ct-filing', 'Corporate Tax return filing →')}</li>
          <li>{link('service-bookkeeping', 'Outsourced bookkeeping →')}</li>
        </ul>
      </div>
    </div>
  );
}

function SupplierVerificationBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  // Three diagrams, defined inside the body so they travel in this article's
  // own chunk rather than the shared bundle — nothing else on the site uses them.
  const FIG = { margin: '36px 0 40px' };
  const CAP = { fontSize: 11, color: 'var(--aa-steel)', marginTop: 10, letterSpacing: '0.06em' };
  const qBox = { fill: '#fff', stroke: '#C7C8CA', strokeWidth: 1 };
  const qText = { fontSize: 13, fontWeight: 600, fill: '#1A1A2E', fontFamily: 'inherit' };
  const oTitle = { fontSize: 14, fontWeight: 700, fontFamily: 'inherit' };
  const oText = { fontSize: 11.5, fill: '#4A5260', fontFamily: 'inherit' };
  const branch = { fontSize: 10, fontWeight: 700, fill: '#525358', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.08em' };
  const Arrow = ({ d }) => <path d={d} fill="none" stroke="#9AA3AF" strokeWidth="1.6" markerEnd="url(#aa13-arrow)" />;

  const Article54Tree = () => (
    <figure className="aa-figwide" style={FIG}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 476"
          role="img"
          aria-label="Decision tree for Article 54 bis of the UAE VAT Law. First question: was the supply part of a supply or chain of supplies related to tax evasion? If no, the input tax stands, because neither limb of the article is engaged. If yes, second question: did you know that when you deducted the input tax? If yes, clause 1 applies and, once that connection is established, the Authority shall reject the deduction rather than may. If no, third question: had you verified the supplier and the supply as Decision 13 requires? If yes, no deeming applies and whether you should have known is judged on the circumstances of the supply. If no, clause 3 treats you as having been required to be aware, which feeds clause 2 only: the Authority may reject the deduction, at its discretion, and evasion in the chain is still required."
          style={{ display: 'block', width: '100%', minWidth: 600, height: 'auto' }}
        >
          <defs>
            <marker id="aa13-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#9AA3AF" />
            </marker>
          </defs>

          {/* ---- Stage 1: is there evasion in the chain at all? */}
          <rect x="30" y="20" width="290" height="76" rx="3" {...qBox} />
          <text x="175" y="52" textAnchor="middle" style={qText}><tspan x="175">Was the supply part of a supply or</tspan><tspan x="175" dy="18">chain of supplies related to tax evasion?</tspan></text>
          <Arrow d="M 320 58 H 384" />
          <text x="352" y="50" textAnchor="middle" style={branch}>NO</text>
          <rect x="390" y="20" width="300" height="76" rx="3" fill="#F2FAF5" stroke="#86C7A4" strokeWidth="1" />
          <text x="408" y="46" style={{ ...oTitle, fill: '#1B6E45' }}>Input tax stands.</text>
          <text x="408" y="66" style={oText}><tspan x="408">Neither limb is engaged. Both of them</tspan><tspan x="408" dy="16">independently require evasion in the chain.</tspan></text>

          <Arrow d="M 175 96 V 126" />
          <text x="186" y="116" style={branch}>YES</text>

          {/* ---- Stage 2: actual knowledge — the mandatory limb */}
          <rect x="30" y="130" width="290" height="76" rx="3" {...qBox} />
          <text x="175" y="162" textAnchor="middle" style={qText}><tspan x="175">Did you know that when you</tspan><tspan x="175" dy="18">deducted the input tax?</tspan></text>
          <Arrow d="M 320 168 H 384" />
          <text x="352" y="160" textAnchor="middle" style={branch}>YES</text>
          <rect x="390" y="130" width="300" height="76" rx="3" fill="#FEF2F2" stroke="#E88C8C" strokeWidth="1" />
          <text x="408" y="156" style={{ ...oTitle, fill: '#B3261E' }}>The FTA shall reject.</text>
          <text x="408" y="176" style={oText}><tspan x="408">Article 54 bis(1). Once the</tspan><tspan x="408" dy="16">connection is established: shall, not may.</tspan></text>

          <Arrow d="M 175 206 V 236" />
          <text x="186" y="226" style={branch}>NO</text>

          {/* ---- Stage 3: this is the only place Decision 13 operates */}
          <rect x="30" y="240" width="290" height="76" rx="3" fill="#ECF7FC" stroke="#00B0F0" strokeWidth="1.4" />
          <text x="175" y="272" textAnchor="middle" style={qText}><tspan x="175">Had you verified the supplier and</tspan><tspan x="175" dy="18">the supply as Decision 13 requires?</tspan></text>
          <Arrow d="M 320 278 H 384" />
          <text x="352" y="270" textAnchor="middle" style={branch}>YES</text>
          <rect x="390" y="240" width="300" height="76" rx="3" fill="#F2FAF5" stroke="#86C7A4" strokeWidth="1" />
          <text x="408" y="266" style={{ ...oTitle, fill: '#1B6E45' }}>You keep the argument.</text>
          <text x="408" y="286" style={oText}><tspan x="408">No deeming. Whether you should have</tspan><tspan x="408" dy="16">known is judged on the circumstances.</tspan></text>

          <Arrow d="M 175 316 V 350" />
          <text x="186" y="340" style={branch}>NO</text>

          {/* ---- Stage 4: the deeming rule, and its limits */}
          <rect x="30" y="352" width="660" height="104" rx="3" fill="#FFF7ED" stroke="#F0A868" strokeWidth="1.4" />
          <text x="52" y="382" style={{ ...oTitle, fill: '#9A3412' }}>You are treated as having been required to be aware.</text>
          <text x="52" y="406" style={{ ...oText, fontSize: 12 }}><tspan x="52">Article 54 bis(3) feeds the second limb only — so the FTA <tspan style={{ fontWeight: 700 }}>may</tspan> reject the deduction, not must.</tspan><tspan x="52" dy="18">The defence that you had no way of knowing is gone. The discretion remains, and so does the</tspan><tspan x="52" dy="18">requirement that there be evasion in the chain in the first place.</tspan></text>
        </svg>
      </div>
      <figcaption className="mono" style={CAP}>WHERE DECISION 13 ATTACHES — ARTICLE 54 BIS, CLAUSE BY CLAUSE</figcaption>
    </figure>
  );

  const ThresholdFlow = () => (
    <figure className="aa-figwide" style={FIG}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 470"
          role="img"
          aria-label="Flowchart for deciding which checks apply to a purchase under FTA Decision 13. Start with a purchase you intend to deduct. First ask whether your rolling 12-month spend with that supplier — the past 12 months, or what you expect over the next 12 — exceeds AED 100,000. If it does not, ask whether this supply is less than AED 10,000 excluding VAT: if yes, you may disregard the whole Decision for that supply, supplier checks included; if no, the full check applies. If the rolling spend does exceed AED 100,000, the AED 10,000 exception is switched off, and you ask instead whether spend also exceeds AED 375,000: if not, the full check applies; if it does, the full check applies plus a written confirmation from a UAE bank and a documented review of public reviews and media coverage. The full check means the Article 3 supplier file — identity, place of business and risk indicators — together with the Article 4 checks on the invoice itself."
          style={{ display: 'block', width: '100%', minWidth: 620, height: 'auto' }}
        >
          <rect x="265" y="16" width="190" height="36" rx="18" fill="#1A1A2E" />
          <text x="360" y="39" textAnchor="middle" style={{ fontSize: 13, fontWeight: 600, fill: '#fff', fontFamily: 'inherit' }}>A purchase to deduct</text>
          <Arrow d="M 360 52 V 74" />

          {/* Gate 1 — the supplier aggregate governs everything below it */}
          <rect x="185" y="78" width="350" height="76" rx="3" {...qBox} />
          <text x="360" y="104" textAnchor="middle" style={qText}><tspan x="360">Rolling 12-month spend with this supplier</tspan><tspan x="360" dy="18">exceeds AED 100,000?</tspan></text>
          <text x="360" y="141" textAnchor="middle" style={{ fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' }}>the past 12 months, or what you expect over the next 12</text>

          <Arrow d="M 300 154 V 166 H 165 V 176" />
          <text x="232" y="162" textAnchor="middle" style={branch}>NO</text>
          <Arrow d="M 420 154 V 166 H 555 V 176" />
          <text x="488" y="162" textAnchor="middle" style={branch}>YES</text>

          <rect x="40" y="180" width="250" height="64" rx="3" {...qBox} />
          <text x="165" y="208" textAnchor="middle" style={qText}><tspan x="165">Is this supply less than</tspan><tspan x="165" dy="18">AED 10,000, VAT-exclusive?</tspan></text>

          <rect x="430" y="180" width="250" height="64" rx="3" {...qBox} />
          <text x="555" y="208" textAnchor="middle" style={qText}><tspan x="555">Does that spend also</tspan><tspan x="555" dy="18">exceed AED 375,000?</tspan></text>

          <Arrow d="M 124 244 V 294" />
          <text x="132" y="272" style={branch}>YES</text>
          <Arrow d="M 220 244 V 268 H 360 V 294" />
          <text x="286" y="264" textAnchor="middle" style={branch}>NO</text>
          <Arrow d="M 500 244 V 268 H 360 V 294" />
          <text x="434" y="264" textAnchor="middle" style={branch}>NO</text>
          <Arrow d="M 596 244 V 294" />
          <text x="604" y="272" style={branch}>YES</text>

          {/* ---- The three outcomes */}
          <rect x="16" y="296" width="216" height="152" rx="3" fill="#F2FAF5" stroke="#86C7A4" strokeWidth="1" />
          <text x="34" y="326" style={{ ...oTitle, fill: '#1B6E45' }}>Nothing to do</text>
          <text x="34" y="350" style={oText}><tspan x="34">Article 6(1) lets you</tspan><tspan x="34" dy="16">disregard the whole</tspan><tspan x="34" dy="16">Decision for this supply —</tspan><tspan x="34" dy="16">supplier checks included.</tspan></text>

          <rect x="252" y="296" width="216" height="152" rx="3" fill="#F7F8F9" stroke="#9AA3AF" strokeWidth="1.2" />
          <text x="270" y="326" style={{ ...oTitle, fill: '#1A1A2E' }}>The full check</text>
          <text x="270" y="350" style={oText}><tspan x="270"><tspan style={{ fontWeight: 700 }}>Article 3</tspan> supplier file:</tspan><tspan x="270" dy="16">identity, place of business,</tspan><tspan x="270" dy="16">risk indicators. Annual.</tspan></text>
          <text x="270" y="414" style={oText}><tspan x="270"><tspan style={{ fontWeight: 700 }}>Article 4</tspan> on this invoice:</tspan><tspan x="270" dy="16">rationale, pricing, licensed</tspan><tspan x="270" dy="16">activity, payment method.</tspan></text>

          <rect x="488" y="296" width="216" height="152" rx="3" fill="#ECF7FC" stroke="#00B0F0" strokeWidth="1.4" />
          <text x="506" y="326" style={{ ...oTitle, fill: '#125A79' }}>Full check, plus two</text>
          <text x="506" y="350" style={oText}><tspan x="506">Everything in the middle</tspan><tspan x="506" dy="16">column, and also:</tspan></text>
          <text x="506" y="398" style={oText}><tspan x="506">· a UAE bank confirmation</tspan><tspan x="506" dy="16">· a documented review of</tspan><tspan x="506" dy="16">&#160;&#160;public reviews and media</tspan></text>
        </svg>
      </div>
      <figcaption className="mono" style={CAP}>WHICH CHECKS APPLY TO THIS PURCHASE — DECISION 13, ARTICLES 3, 4 AND 6</figcaption>
    </figure>
  );

  // Inline calculator. It lives inside the article body on purpose, so it
  // travels in this article's chunk rather than the shared bundle, and so the
  // reader answers their own question at the moment they are asking it —
  // GA showed hundreds of article readers and almost no traffic reaching the
  // tool pages, which is the gap this closes.
  const SupplierCheckTool = () => {
    const [spend, setSpend] = React.useState('');
    const [invoice, setInvoice] = React.useState('');
    const read = window.AAMoney.aaParseNumStrict;
    const num = (s) => { const n = read(s); return n == null || isNaN(n) || n < 0 ? 0 : n; };
    const bad = [spend, invoice].some((s) => { const n = read(s); return n != null && (isNaN(n) || n < 0); });
    const money = (n) => 'AED ' + Math.round(n).toLocaleString('en-AE');
    const sp = num(spend), inv = num(invoice);
    const touched = spend.trim() !== '' || invoice.trim() !== '';

    // Article 6(2) switches off the Article 6(1) exception once the rolling
    // supplier aggregate exceeds AED 100,000 — the interaction most readers miss.
    const over100 = sp > 100000;
    const over375 = sp > 375000;
    const underTen = inv > 0 && inv < 10000;
    const exempt = underTen && !over100;

    const verdict = exempt
      ? { tone: 'clear', head: 'Nothing to do for this supply',
          body: 'Under AED 10,000 and your rolling spend with this supplier stays under AED 100,000, so Article 6(1) lets you disregard the whole Decision for it — supplier checks included.' }
      : over375
        ? { tone: 'high', head: 'Full check, plus the two extras',
            body: 'Spend above AED 375,000 adds a written confirmation from a UAE bank that the supplier holds an account, and a documented review of public reviews and media coverage — on top of the Article 3 supplier file and the Article 4 checks on this invoice.' }
        : { tone: 'mid', head: 'The full check applies',
            body: over100 && underTen
              ? 'This supply is under AED 10,000, but your rolling spend with this supplier exceeds AED 100,000 — which switches that exception off completely. Article 3 supplier file and Article 4 checks are required for this invoice, and for every one after it.'
              : 'Article 3 supplier file — identity, place of business, risk indicators, refreshed every 12 months — plus the Article 4 checks on this invoice.' };

    const tones = {
      clear: { bg: '#F2FAF5', br: '#86C7A4', fg: '#1B6E45' },
      mid:   { bg: '#F7F8F9', br: '#9AA3AF', fg: '#1A1A2E' },
      high:  { bg: '#ECF7FC', br: '#00B0F0', fg: '#125A79' },
    };
    const t = tones[verdict.tone];
    const inputStyle = { width: '100%', padding: '11px 13px', border: '1px solid var(--aa-rule)', borderRadius: 4, fontSize: 16, fontFamily: 'var(--aa-font-mono, monospace)', background: '#fff', color: 'var(--aa-charcoal)' };
    const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--aa-charcoal)', marginBottom: 7 };

    return (
      <div style={{ margin: '34px 0 38px', border: '1px solid var(--aa-rule)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ background: 'var(--aa-charcoal)', '--aa-cyan-text': 'var(--aa-cyan)', padding: '16px 22px' }}>
          <div className="eyebrow" style={{ color: 'var(--aa-cyan-text)', margin: 0 }}>Check one supplier</div>
          <p style={{ margin: '6px 0 0', color: 'rgba(255,255,255,0.82)', fontSize: 14, lineHeight: 1.5 }}>
            Two numbers decide how much of this Decision applies to a purchase. Nothing is sent anywhere.
          </p>
        </div>
        <div style={{ padding: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <div>
            <label htmlFor="aa-sc-spend" style={labelStyle}>Rolling 12-month spend with this supplier</label>
            <input id="aa-sc-spend" style={inputStyle} inputMode="numeric" value={spend}
              onChange={(e) => setSpend(e.target.value)} placeholder="e.g. 120,000" />
            <p style={{ fontSize: 11.5, color: 'var(--aa-steel)', margin: '6px 0 0' }}>Past 12 months, or what you expect over the next 12.</p>
          </div>
          <div>
            <label htmlFor="aa-sc-invoice" style={labelStyle}>This invoice, VAT-exclusive</label>
            <input id="aa-sc-invoice" style={inputStyle} inputMode="numeric" value={invoice}
              onChange={(e) => setInvoice(e.target.value)} placeholder="e.g. 8,000" />
            <p style={{ fontSize: 11.5, color: 'var(--aa-steel)', margin: '6px 0 0' }}>The consideration, not the invoice total.</p>
          </div>
        </div>
        {bad ? <p role="alert" style={{ margin: '0 22px 22px', fontSize: 14, fontWeight: 600, color: '#B42318' }}>Please type a number like 120,000.</p> : touched ? (
          <div style={{ margin: '0 22px 22px', padding: '18px 20px', background: t.bg, borderLeft: '3px solid ' + t.br, borderRadius: 4 }}>
            <div style={{ fontFamily: 'var(--aa-font-display)', fontSize: 21, color: t.fg, textTransform: 'uppercase', letterSpacing: '0.01em' }}>{verdict.head}</div>
            <p style={{ margin: '9px 0 0', fontSize: 15, lineHeight: 1.6, color: 'var(--aa-charcoal-800)' }}>{verdict.body}</p>
            <p style={{ margin: '12px 0 0', fontSize: 12.5, color: 'var(--aa-steel)' }}>
              Spend {money(sp)} · invoice {money(inv)} · thresholds AED 10,000 per supply, AED 100,000 and AED 375,000 per supplier over 12 months.
            </p>
          </div>
        ) : null}
        <div style={{ padding: '0 22px 22px' }}>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--aa-charcoal-800)' }}>
            Doing this for one supplier is arithmetic. Doing it across a purchase ledger is the work.
            We run the rolling 12-month analysis and draft the Article&nbsp;5(4) policy. {link('contact', 'Talk to us →')}
          </p>
        </div>
      </div>
    );
  };

  const Decision13Timeline = () => (
    <figure className="aa-figwide" style={FIG}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 206"
          role="img"
          aria-label="Timeline of the dates governing FTA Decision 13. On 1 October 2025 the 12-month look-back window opens, because the rolling tests in the Decision measure the previous twelve months from the date it takes effect. On 1 January 2026 Article 54 bis of the VAT Law comes into force, inserted by Federal Decree-Law 16 of 2025. On 1 October 2026 Decision 13 itself takes effect. A band across the whole timeline shows that on 1 October 2026 the look-back already reaches back to October 2025, so the data requirement is historic rather than future. A second band shows the nine months between Article 54 bis taking effect and the measures it points to taking effect."
          style={{ display: 'block', width: '100%', minWidth: 560, height: 'auto' }}
        >
          {/* Band 1 — the look-back already covers the whole span. Labels sit
              INSIDE their bands: floating them below left the caption reading
              as though it belonged to the axis rather than to the band. */}
          <rect x="60" y="20" width="600" height="24" rx="3" fill="#ECF7FC" stroke="#9BD8F0" strokeWidth="1" />
          <path d="M 60 20 V 44 M 660 20 V 44" stroke="#00B0F0" strokeWidth="2.5" />
          <text x="360" y="36" textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: '#125A79', fontFamily: 'inherit' }}>On 1 October 2026 the 12-month look-back already reaches back to here</text>

          {/* Band 2 — the nine-month gap, stated and not resolved */}
          <rect x="210" y="58" width="450" height="24" rx="3" fill="#FFF7ED" stroke="#F0A868" strokeWidth="1" />
          <path d="M 210 58 V 82 M 660 58 V 82" stroke="#EA8C3F" strokeWidth="2.5" />
          <text x="435" y="74" textAnchor="middle" style={{ fontSize: 10.5, fill: '#9A3412', fontFamily: 'inherit' }}>Nine months between the article and the measures it points to</text>

          {/* Axis */}
          <path d="M 60 44 V 112 M 210 82 V 112 M 660 44 V 112" stroke="#C7C8CA" strokeWidth="1" strokeDasharray="4 5" />
          <line x1="60" y1="122" x2="660" y2="122" stroke="#1A1A2E" strokeWidth="2.5" />

          <circle cx="60" cy="122" r="7.5" fill="#fff" stroke="#176E93" strokeWidth="2.5" />
          <circle cx="60" cy="122" r="3" fill="#00B0F0" />
          <circle cx="210" cy="122" r="7.5" fill="#fff" stroke="#176E93" strokeWidth="2.5" />
          <circle cx="210" cy="122" r="3" fill="#00B0F0" />
          <circle cx="660" cy="122" r="9.5" fill="#00B0F0" stroke="#125A79" strokeWidth="2.5" />
          <circle cx="660" cy="122" r="3.5" fill="#fff" />

          <text x="52" y="160" style={{ fontSize: 12, fontWeight: 700, fill: '#1A1A2E', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.04em' }}>1 OCT 2025</text>
          <text x="52" y="178" style={{ fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' }}>look-back opens</text>

          <text x="210" y="160" textAnchor="middle" style={{ fontSize: 12, fontWeight: 700, fill: '#1A1A2E', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.04em' }}>1 JAN 2026</text>
          <text x="210" y="178" textAnchor="middle" style={{ fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' }}><tspan x="210">Article 54 bis in force</tspan><tspan x="210" dy="14">(FDL 16 of 2025)</tspan></text>

          <text x="668" y="160" textAnchor="end" style={{ fontSize: 12, fontWeight: 700, fill: '#125A79', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.04em' }}>1 OCT 2026</text>
          <text x="668" y="178" textAnchor="end" style={{ fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' }}>Decision 13 takes effect</text>
        </svg>
      </div>
      <figcaption className="mono" style={CAP}>THE DATES THAT MATTER — AND WHY THE DATA REQUIREMENT IS ALREADY HISTORIC</figcaption>
    </figure>
  );

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>FTA Decision No.&nbsp;13 of 2026 was issued on 22&nbsp;July&nbsp;2026, appeared on the Federal Tax Authority&rsquo;s website on 20&nbsp;August, and took effect on <strong>1&nbsp;October&nbsp;2026</strong>. It sets out the checks a business must run on its suppliers, and on individual purchases, before deducting input VAT. The FTA has since published its guidance, Public Clarification VATP048 (11&nbsp;November&nbsp;2026), covered below. This note is written from the Authority&rsquo;s own text, and it starts with what the Decision does <em>not</em> do, because that is where the practical answer lies.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In force since 1 October 2026 &middot; what to do now (updated 22 December 2026)</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>The Decision&rsquo;s checks cover every purchase you deduct input VAT on.</strong> The FTA&rsquo;s VATP048 says you are not required to apply them to every supply, but they are the evidence you need if evasion is found in the chain. A supply under AED&nbsp;10,000 can be disregarded unless your rolling 12-month spend with that supplier exceeds AED&nbsp;100,000; above AED&nbsp;375,000 with one supplier, the bank confirmation and the reputation review are added.</li>
          <li><strong>The Article&nbsp;5(4) policy should already exist.</strong> If it does not, write it now and name who implements, reviews and supervises the checks.</li>
          <li><strong>For each new supplier from 1&nbsp;October</strong>, keep the verification evidence with the first invoice, not in a separate folder you will have to rebuild later.</li>
          <li><strong>Cash.</strong> The threshold is now set. Ministerial Decision No.&nbsp;256 of 2026 bars input VAT on a supply paid, or intended to be paid, in cash above AED&nbsp;100,000, with a second threshold of AED&nbsp;1,000,000 for all such supplies in twelve consecutive months, for supplies dated on or after 1&nbsp;January&nbsp;2027. {ilink('cash-payments-input-vat-2027', 'The cash threshold, explained →')}</li>
        </ul>
      </div>

      <h2 style={H3}>What it does not do</h2>
      <p>It is easy to read this as <em>no supplier checks, no input VAT</em>. The Decision does not go that far, and the position it actually creates is more useful to know.</p>
      <p>Decision&nbsp;13 does not stand on its own. It gives content to <strong>Article&nbsp;54&nbsp;bis</strong> of the VAT Law, inserted by Federal Decree-Law No.&nbsp;16 of 2025 and in force since 1&nbsp;January&nbsp;2026. Everything turns on its exact words, so here it is in full, as published on the UAE legislation portal:</p>
      <div style={{ margin: '24px 0 26px', borderLeft: '3px solid var(--aa-cyan)', paddingLeft: 22, fontSize: 15.5, lineHeight: 1.6, color: 'var(--aa-charcoal-800)' }}>
        <p style={{ marginTop: 0 }}><strong>1.</strong> The Authority <strong>shall</strong> reject the deduction of recoverable input tax if it is established that the supply in respect of which the deduction is claimed was part of a supply or a chain of supplies connected with tax evasion, and that the Taxable knew of such connection at the time of deducting the recoverable input tax.</p>
        <p><strong>2.</strong> The Authority <strong>may</strong> reject the deduction of recoverable input tax if it is established that the supply in respect of which the deduction is claimed was part of a supply or a chain of supplies connected with tax evasion, and that, having regard to the circumstances of the supply, the Taxable Person should have known of such connection.</p>
        <p style={{ marginBottom: 0 }}><strong>3.</strong> For the purposes of applying the provisions of Clause (2) of this Article, a Taxable Person <strong>shall</strong> be deemed to have been required to know that the supply was part of a supply or a chain of supplies connected with tax evasion where the Taxable Person failed to verify the validity and integrity of the supplies received prior to deducting input tax, in accordance with the measures, procedures, and conditions determined by the Authority in this regard.</p>
      </div>
      <p>Quoted as printed, with the emphasis ours, and including the slip in clause&nbsp;1 where &ldquo;the Taxable&rdquo; plainly means the Taxable Person. The FTA&rsquo;s own consolidation of the VAT Law renders the same Arabic a little differently in English &mdash; &ldquo;related to Tax Evasion&rdquo; rather than &ldquo;connected with tax evasion&rdquo;, &ldquo;aware&rdquo; rather than &ldquo;knew&rdquo;. Nothing turns on the difference, and the Arabic governs either way.</p>
      <p>Note the verbs, because they are carrying the whole architecture. Rejection is <strong>shall</strong> in clause&nbsp;1 and <strong>may</strong> in clause&nbsp;2 &mdash; mandatory where you knew, discretionary where you merely should have known. The <strong>shall</strong> in clause&nbsp;3 is doing something different: it is not about rejecting anything, it makes the <em>deeming</em> automatic. And that third clause is where Decision&nbsp;13 attaches: a taxable person is treated as having been required to be aware if they did not verify the validity and integrity of the supplies they received, in accordance with the measures the Authority determines. That deeming feeds the <strong>second</strong> limb only &mdash; the discretionary one.</p>
      <p>Read the halves together and the practical position is clear. <strong>If there is no tax evasion anywhere in the chain, an imperfect supplier file does not cost you your input VAT</strong> &mdash; both limbs independently require evasion in the chain. But if there is evasion, and you did not run these checks, you have lost the ability to say you had no way of knowing. That defence is what Decision&nbsp;13 takes away. Whether the presumption can be rebutted is not resolved by the English text, and we are not going to tell you it can. (The FTA&rsquo;s guidance of 11&nbsp;November, VATP048, puts it more softly: not verifying &ldquo;may affect&rdquo; your ability to prove you were unaware. See below.)</p>
      <p>One thing to be clear about, because the language is alarming and the effect is narrower than it sounds. <strong>Tax Evasion</strong> here is a defined term, not a loose description: the Tax Procedures Law defines it as a person&rsquo;s use of <em>illegal means</em> resulting in a reduction of the tax due, non-payment of it, or a refund nobody was entitled to. And the evasion Article&nbsp;54&nbsp;bis is concerned with is <strong>somebody else&rsquo;s</strong>, somewhere in the chain behind your invoice. Failing these checks does not make you a tax evader, and none of this is an allegation against you &mdash; it goes only to whether you should have known about another party&rsquo;s conduct.</p>

      <Article54Tree />

      <h2 style={H3}>What the FTA said on 11 November: VATP048</h2>
      <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: -8 }}>This section was added to the page on 22 December 2026.</p>
      <p>The Federal Tax Authority published its guidance on this Decision on 11&nbsp;November&nbsp;2026: <strong>VAT Public Clarification VATP048</strong>, <em>Verification of the Validity and Integrity of the Supplies before Deduction of Input Tax</em>. It agrees with the core of the reading above: the Decision matters only where evasion is established. Its own wording is softer in one place: not verifying &ldquo;may affect&rdquo; your ability to prove you were unaware, although in its examples the buyer &ldquo;will be regarded as &lsquo;should have been aware&rsquo;&rdquo;. Whether the presumption can be rebutted is still not settled. It adds these practical points.</p>
      <ul>
        <li><strong>It only bites where evasion is established.</strong> The Decision &ldquo;is only applicable in the cases where the FTA established that Tax Evasion occurred&rdquo;, and the clarification recalls that under Article&nbsp;51 of the Tax Procedures Law the burden of proving evasion lies with the Authority.</li>
        <li><strong>Compliance is a safe harbour.</strong> Where evasion occurred and you were not actually aware of it, you &ldquo;will not be considered&rdquo; to have been someone who should have been aware &ldquo;if the Taxable Person proves that it complied&rdquo; with the Decision. The FTA also says taxpayers are not required to apply the measures to every supply received, but that building them into normal processes gives the documentary evidence to rely on.</li>
        <li><strong>How the checks can be done.</strong> Meeting an individual supplier can be in person or by phone or video call. A company&rsquo;s incorporation can be checked in official databases, such as the ADGM or DIFC registers, or from its certificate of incorporation or UAE trade licence. The place of business can be checked on web mapping and navigation platforms, or by a visit. For the bank confirmation above AED&nbsp;375,000, the supplier must have a bank account in the UAE, and an IBAN letter issued by a UAE bank to the supplier is given as an example.</li>
        <li><strong>Thresholds are VAT-exclusive.</strong> VATP048 states both the AED&nbsp;10,000 and the AED&nbsp;100,000 figures excluding VAT; the Decision says so only for the first. Neither text states the basis for AED&nbsp;375,000.</li>
        <li><strong>Payment red flags</strong>, restating Article&nbsp;4(2)(a). A third party in the payment chain, or payment to an account outside the supplier&rsquo;s country of incorporation, needs a reasonable commercial explanation that is kept on file.</li>
      </ul>
      <p>Its eight examples show where the FTA draws the line. If evasion is established in the chain, a buyer who dealt with a curtain supplier only on WhatsApp and never checked the supplier&rsquo;s identity, on an AED&nbsp;10,000 job (not below the exception, which needs <em>less than</em> AED&nbsp;10,000), would be regarded as having &ldquo;should have been aware&rdquo;. So would a hotel that accepted bed sheets at AED&nbsp;200 a set against a market price of AED&nbsp;400 to AED&nbsp;800 without asking why, and a bakery that accepted three invoices from different companies for one furniture order, accepting that it was done &ldquo;for convenience purposes&rdquo;. On the other side, a buyer who visited the supplier&rsquo;s warehouse met the place-of-business check, and a clinic that collects serial numbers and customs papers met the check on the goods&rsquo; authenticity and origin; each example covers one check, not all of them.</p>
      <p>VATP048 was issued before Ministerial Decision No.&nbsp;256 of 2026 and still says the cash thresholds &ldquo;will be specified&rdquo; by a decision of the Minister; that figure is now AED&nbsp;100,000 a supply (see below). It does not answer the open questions further down this page.</p>

      <h2 style={H3}>Does this apply to you?</h2>
      <p>Every VAT-registered business that deducts input tax. There is no sectoral carve-out, no government or regulated-entity exception, and nothing in the six pages excludes free zone or designated zone companies &mdash; designated zone status affects where a supply of goods takes place, not a taxable person&rsquo;s deduction. Imports and reverse-charge supplies are caught as well: the Decision&rsquo;s own definition of input tax expressly covers tax due &ldquo;when conducting an Import&rdquo;.</p>
      <p>The only exception is monetary, and it is narrower than it looks.</p>

      <h2 style={H3}>Three numbers, and the one that governs you</h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table className="aa-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th scope="col" className="aa-num" style={{ whiteSpace: 'nowrap' }}>Threshold</th>
              <th scope="col">Measured how</th>
              <th scope="col">Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>AED 10,000</strong></td>
              <td>Per supply, VAT-exclusive. The test is <em>less than</em>.</td>
              <td>You may disregard this Decision entirely for that supply.</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>AED 100,000</strong></td>
              <td>Per supplier, aggregate, VAT-exclusive (VATP048), rolling 12 months back <em>or</em> expected forward. The test is <em>exceeds</em>.</td>
              <td>Switches the AED 10,000 exception off completely for that supplier.</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>AED 375,000</strong></td>
              <td>Per supplier, same rolling test; neither text says whether VAT is included. The test is <em>exceeds</em>.</td>
              <td>Adds a UAE bank confirmation and a documented review of public reputation.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 20 }}>The worked case that matters: an <strong>AED&nbsp;8,000</strong> invoice from a supplier you spend <strong>AED&nbsp;120,000</strong> a year with is <strong>not</strong> exempt. The first threshold would have covered it. The second disapplies the exception outright &mdash; so the full supplier check and the full supply check are required for that AED&nbsp;8,000 purchase, and for every one after it.</p>
      <p>Three boundary points, each easy to miss:</p>
      <ul>
        <li>The test is <em>less than</em> AED&nbsp;10,000, so an invoice of exactly AED&nbsp;10,000 does not qualify for the exception. It is also not the same line as the simplified tax invoice threshold in the VAT Executive Regulation, which reads &ldquo;does not exceed AED&nbsp;10,000&rdquo;. A supply of exactly AED&nbsp;10,000 falls on opposite sides of the two.</li>
        <li>Test the <strong>VAT-exclusive</strong> consideration, not the invoice total.</li>
        <li>There is no anti-fragmentation rule at supply level. Splitting an AED&nbsp;30,000 order into four invoices does keep each one under the first threshold &mdash; and all AED&nbsp;30,000 still counts toward the AED&nbsp;100,000 supplier aggregate, which is the only backstop the Decision has.</li>
      </ul>
      <p>And where the exception does apply, it disapplies the <strong>whole</strong> Decision, not just the invoice-level checks. The mirror of that is the trap &mdash; once AED&nbsp;100,000 is crossed, supplier onboarding becomes due too, even for the small invoices.</p>

      <ThresholdFlow />

      <SupplierCheckTool />

      <div style={{ marginTop: 28, padding: '20px 22px', background: 'var(--aa-cyan-050)', borderLeft: '3px solid var(--aa-cyan)', borderRadius: 4 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>Three different AED 375,000s</div>
        <p style={{ margin: 0, fontSize: 15.5 }}>One number, three unrelated tests. <strong>Supplies you make</strong> &mdash; the VAT mandatory registration threshold. <strong>Taxable income</strong> &mdash; the 0% Corporate Tax band. <strong>Purchases from one supplier</strong> &mdash; this Decision. The mechanics differ too: VAT registration looks forward 30&nbsp;days, this Decision looks forward 12&nbsp;months.</p>
      </div>

      <h2 style={H3}>Once per supplier</h2>
      <p><strong>Identity.</strong> Where the supplier is a natural person: a copy of the Emirates ID or passport, and &mdash; the part that will surprise people &mdash; you must meet them, in person or virtually, before the supply (VATP048 accepts a phone or video call). Where the supplier is a company: verify incorporation through official records and obtain identification for the authorised representative. <strong>The meeting requirement does not apply to companies.</strong></p>
      <p><strong>Place of business.</strong> Verify that the supplier has a real place of business, electronically or by visiting, and that it is consistent with what they actually do.</p>
      <p><strong>Risk indicators.</strong> Three of them: an address changed more than twice in the previous 12&nbsp;months; key employees &mdash; managers, or the people you deal with &mdash; changed more than twice in the previous 12&nbsp;months; and commercial transactions disproportionate or unexpected in volume, value or nature against the size and history of that supplier&rsquo;s business. Where an indicator is present, the Decision requires you to obtain and document a reasonable explanation. <strong>The Decision itself does not tell you to stop dealing with the supplier.</strong> It tells you to write the file note, and the explanation must not contradict what you know. The FTA&rsquo;s guidance is stricter in tone: VATP048 says the buyer &ldquo;must ensure that none of the risk indicators&rdquo; applies. In its example, a warehouse hired a start-up claiming 25 consultants for an ERP project when its website showed three employees and only mobile-app experience; if evasion is established, the warehouse is regarded as having &ldquo;should have been aware&rdquo; because the risk indicator existed, and the example mentions no explanation. Treat an indicator you cannot explain as a reason to stop.</p>
      <p><strong>Above AED&nbsp;375,000 with one supplier</strong>, two more: a written confirmation from an authorised bank in the State that the supplier holds a bank account, carrying no relevant reservations or conditions &mdash; usefully, it need not be issued to you &mdash; and a documented review of publicly available reviews and media coverage from reliable sources.</p>
      <p>That bank letter is the hardest operational ask in the instrument, and it has an obvious gap. &ldquo;An authorised bank in the State&rdquo; means a UAE bank; a non-resident supplier will not hold one; and the Decision offers no alternative test while plainly bringing imports into scope. That is a question for the FTA, not one we can answer for you. VATP048 gives an IBAN letter as an example and says the supplier must have a bank account in the UAE, so it confirms the gap for non-resident suppliers rather than closing it.</p>

      <h2 style={H3}>Every invoice</h2>
      <p>The workload is asymmetric, and this is the part most easily overlooked. The <strong>supplier</strong> file is annual &mdash; Article&nbsp;5 requires verification when you deal with a supplier for the first time, or on recurrent dealings where they have not been verified in the previous 12&nbsp;months. The <strong>supply</strong> check under Article&nbsp;4 runs on every taxable supply you receive that is not inside the AED&nbsp;10,000 exception. (VATP048 adds that you are not required to apply the measures to every supply; the cost of skipping them is the evidence you lack if evasion is later found.)</p>
      <p>Article&nbsp;4 asks you to satisfy yourself that there is a genuine commercial rationale for the transaction; that price and margin are justifiable against the market; that the supply is not outside the supplier&rsquo;s licensed activity; and, where a third party or intermediary is involved, that there is a reasonable commercial explanation for their role. For <strong>goods</strong> it adds authenticity and origin, and the validity of the supplier&rsquo;s ownership or right to dispose. The Decision says what to verify. It sets no documentary standard for how &mdash; so do not accept that a certificate of origin has suddenly become mandatory.</p>
      <p><strong>Payment carries its own condition, in mandatory language.</strong> The consideration &ldquo;shall be paid by electronic means&rdquo;. Cash is not prohibited &mdash; the clause expressly contemplates it &mdash; but a cash payment must rest on a documented commercial reason, be easily verifiable, and fall within &ldquo;the thresholds specified in the applicable Tax legislation&rdquo;. We went looking for that threshold. The word &ldquo;cash&rdquo; does not appear anywhere in the VAT Law itself, and the one mention of it in the Tax Procedures Law is about settling a disputed amount with the Authority &mdash; not a ceiling on what you may pay a supplier. So two of the three conditions are workable today, and the third points at a figure we have not been able to find.</p>
      <p><strong>Update, 11 September 2026.</strong> The threshold now has a home. Cabinet Decision No.&nbsp;149 of 2026, issued on 1&nbsp;September, adds a Clause&nbsp;3 to Article&nbsp;54 of the VAT Executive Regulation, in force from 1&nbsp;October &mdash; the same day as this Decision: input tax may not be recovered on any supply whose value exceeds an amount to be set in a decision of the Minister of Finance, where the consideration is paid <em>or intended to be paid</em> in cash, in accordance with the controls in that decision. The amount itself is still to come; at the date of this update the Minister&rsquo;s decision had not been published. Two things follow. The cash condition above no longer points at nothing &mdash; it points at a ministerial threshold that will also, on its own and without any evasion in the chain, bar the input tax above it. And &ldquo;intended to be paid&rdquo; puts the test at the point of claim, not at settlement. {ilink('vat-executive-regulation-amendments-october-2026', 'Every amendment in Cabinet Decision 149, article by article →')}</p>
      <p><strong>Update, 21 December 2026.</strong> The figure is published. Ministerial Decision No.&nbsp;256 of 2026, issued on 25&nbsp;November, sets the threshold at <strong>AED&nbsp;100,000</strong> for each supply paid, or intended to be paid, in cash and, without prejudice to that, <strong>AED&nbsp;1,000,000</strong> for all such supplies during twelve consecutive months. It applies to supplies with a date of supply on or after 1&nbsp;January&nbsp;2027. Cash includes any means that does not let the transfer be verified through a licensed financial institution; splitting a supply, or issuing several invoices or making several payments, to stay under the threshold is not permitted; and the Authority can ask for evidence of how a supply was paid. So the third condition of the payment test now has its numbers. {ilink('cash-payments-input-vat-2027', 'Ministerial Decision 256, in full →')}</p>

      <h2 style={H3}>The one document that has had to exist since 1 October</h2>
      <p>Article&nbsp;5(4) requires a documented policy for these verification procedures, stating the powers and responsibilities of the persons implementing, reviewing and supervising them, kept with your tax records.</p>
      <p>Deal with this one first, for a specific reason: its timing does not depend on any of the open questions below. It is also the single thing an FTA officer can ask for on day one, because either it exists or it does not. It does not require three different people, and it is not filed with the Authority.</p>
      <div style={{ marginTop: 22, padding: '20px 22px', border: '1px solid var(--aa-cyan)', borderRadius: 4 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 10 }}>We can write this one for you</div>
        <p style={{ margin: 0, fontSize: 15.5 }}>The policy is a short document, but it has to name the right people and match how your purchase ledger actually runs &mdash; a template with the wrong names in it is worse than none. We draft it alongside the rolling 12-month supplier analysis that tells you which suppliers sit above AED&nbsp;100,000 and AED&nbsp;375,000, because those two numbers decide how much of this Decision applies to you at all. {link('contact', 'Talk to us about the policy →')}</p>
      </div>

      <h2 style={H3}>What it costs if you get it wrong</h2>
      <p>Decision&nbsp;13 carries <strong>no penalty of its own</strong>. There is none in its seven articles, and the consolidated administrative penalties schedule contains no violation for failing to verify a supplier, failing to verify a supply, or failing to hold the Article&nbsp;5(4) policy. We have not found a penalty attached to this Decision in either instrument.</p>
      <p>The exposure is the <strong>denied deduction itself</strong>, and then the ordinary consequences of an understated return under the penalty schedule &mdash; with a materially better outcome if you correct by voluntary disclosure before the Authority notifies an audit than after. Whether the general records penalty reaches these particular files is arguable, and we would not assert it either way.</p>

      <h2 style={H3}>Two things the Decision leaves open</h2>
      <p><strong>Does this catch supplies received before 1&nbsp;October but deducted on or after it?</strong> The Decision is silent &mdash; no transitional provision and no grandfathering, in either language version. There are textual pulls both ways. Article&nbsp;2 scopes the Decision to verification &ldquo;before deduction of Input Tax&rdquo;, which points at the deduction date; but the duty to meet a natural-person supplier arises before the supply, which cannot be complied with retrospectively at all. We will not resolve that for you. The practical answer is the one that is right under either reading: start applying this to new suppliers and new purchases now.</p>
      <p><strong>From what point is the AED&nbsp;10,000 exception lost once you cross AED&nbsp;100,000 with a supplier?</strong> Article&nbsp;6(2) says only that the exception &ldquo;shall not apply&rdquo;. No commencement point, no retrospective-adjustment mechanism, nothing on curing supplies already deducted. The prudent operating position &mdash; verify the supplier as soon as the forward-looking limb makes AED&nbsp;100,000 foreseeable, on signing the framework contract rather than on crossing the line mid-year &mdash; is defensible under either answer.</p>
      <p>There is a third gap worth naming. Article&nbsp;54&nbsp;bis has referred to &ldquo;the measures, procedures and conditions determined by the Authority&rdquo; since 1&nbsp;January&nbsp;2026, but the Decision determining them took effect on 1&nbsp;October&nbsp;2026. We found no earlier instrument specifying them for that nine-month window, and we cannot confirm that none exists. The position for that period is unclear. The FTA&rsquo;s clarification VATP048 of 11&nbsp;November does not address any of the three.</p>

      <Decision13Timeline />

      <h2 style={H3}>E-invoicing will not do this for you</h2>
      <p>Different regimes, different timelines, different populations. Decision&nbsp;13 has applied since 1&nbsp;October&nbsp;2026. E-invoicing Phase&nbsp;1 goes live on 1&nbsp;January&nbsp;2027 for businesses at or above AED&nbsp;50&nbsp;million, with smaller businesses following later in 2027 &mdash; and the Phase&nbsp;1 ASP appointment deadline now sits at 30&nbsp;October&nbsp;2026. E-invoicing covers B2B and B2G; B2C sits outside it, and outside nothing in Decision&nbsp;13.</p>
      <p>More fundamentally, an Accredited Service Provider validates the structure of an invoice against the FTA&rsquo;s data dictionary. It does not verify that your supplier exists, trades from a real address, or sits in an honest chain. That reading of the overlap is ours, not the Authority&rsquo;s.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Run a rolling 12-month purchase report by supplier</strong> and sort it into three buckets: above AED&nbsp;375,000, above AED&nbsp;100,000, and the rest. Note what that means &mdash; on 1&nbsp;October the look-back already reaches back to October&nbsp;2025. The data you need is historic, not future. A business that cannot produce spend by supplier for the last twelve months is already behind.</li>
        <li><strong>Build the supplier file</strong> for both upper buckets: identification, incorporation, place of business, risk-indicator notes. Add the bank confirmation and the reputation review for the top bucket &mdash; and start the bank letters early, because they run on someone else&rsquo;s turnaround.</li>
        <li><strong>Write the Article&nbsp;5(4) policy</strong> and name who implements, who reviews and who supervises.</li>
        <li><strong>Put the Article&nbsp;4 checks into the purchase-invoice approval workflow.</strong> The Decision sets them per invoice, and nobody will do them as a separate monthly exercise.</li>
        <li><strong>Decide your position on cash payments</strong> now, in writing, while it is a policy choice rather than an audit answer &mdash; and tag cash-settled purchase invoices in the ledger, because the Executive Regulation bars input tax on cash purchases above the Minister&rsquo;s threshold (Article&nbsp;54(3), added by Cabinet Decision No.&nbsp;149 of 2026) &mdash; AED&nbsp;100,000 a supply from 1&nbsp;January&nbsp;2027 under Ministerial Decision No.&nbsp;256 of 2026.</li>
      </ul>

      {artNote('Written on 20 August 2026 from the FTA’s published text of Decision No. 13 of 2026 and the consolidated VAT Law published by the Ministry of Finance (the consolidation of 28 November 2025, which carries Article 54 bis as inserted by Federal Decree-Law No. 16 of 2025). Article 54 bis is quoted from the UAE legislation portal, uaelegislation.gov.ae. Tax Evasion is defined at Article 1 of Federal Decree-Law No. 28 of 2022 on Tax Procedures. The FTA had issued no guidance on this Decision at that date, and we found no published commentary on it. Updated 11 September 2026 for Cabinet Decision No. 149 of 2026, which adds Article 54(3) to the Executive Regulation from 1 October 2026; the Minister’s decision setting the cash threshold had not been published at that date. Checked again on 22 September 2026: the FTA’s page for the Decision still carries the text alone, with no guide or clarification, and the cash threshold is still to be set. The English texts are unofficial translations; the Arabic governs. Updated 21 December 2026 for Ministerial Decision No. 256 of 2026 (issued 25 November 2026), which sets the cash threshold for supplies dated on or after 1 January 2027. Updated 22 December 2026 for FTA Public Clarification VATP048 (issued 11 November 2026), which also notes that a Public Clarification does not amend the law. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('uae-vat-guide-dubai', 'UAE VAT: a complete guide →')}</li>
          <li>{ilink('uae-e-invoicing-deadlines-phases', 'E-invoicing: every deadline by phase →')}</li>
          <li>{link('service-vat', 'UAE VAT compliance and filing →')}</li>
          <li>{link('service-bookkeeping', 'Outsourced bookkeeping →')}</li>
        </ul>
      </div>
    </div>
  );
}

function RecordCopyStandardBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );

  // Defined in the body so it ships in this article's chunk, not the shared bundle.
  const GateDiagram = () => {
    const cap = { fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' };
    const gateNo = { fontSize: 11, fontWeight: 700, fill: '#0A7CA8', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.1em' };
    const gateTitle = { fontSize: 15.5, fontWeight: 700, fill: '#1A1A2E', fontFamily: 'inherit' };
    const ok = { fontSize: 11.5, fill: '#1B6E45', fontFamily: 'inherit' };
    const no = { fontSize: 11.5, fill: '#B3261E', fontFamily: 'inherit' };
    const Gate = ({ x, n, title, art, passes, fails }) => (
      <g>
        <rect x={x} y={92} width={196} height={202} rx={4} fill="#fff" stroke="#C7C8CA" strokeWidth="1" />
        <rect x={x} y={92} width={196} height={4} fill="#00B0F0" />
        <text x={x + 18} y={122} style={gateNo}>{n}</text>
        <text x={x + 18} y={146} style={gateTitle}>{title}</text>
        <text x={x + 18} y={165} style={cap}>{art}</text>
        <line x1={x + 18} y1={180} x2={x + 178} y2={180} stroke="#E4E6E9" strokeWidth="1" />
        {passes.map((t, i) => (
          <text key={'p' + i} x={x + 32} y={202 + i * 17} style={ok}>
            <tspan x={x + 18} style={{ fontWeight: 700 }}>✓</tspan><tspan x={x + 32}>{t}</tspan>
          </text>
        ))}
        {fails.map((t, i) => (
          <text key={'f' + i} x={x + 32} y={202 + passes.length * 17 + 14 + i * 17} style={no}>
            <tspan x={x + 18} style={{ fontWeight: 700 }}>✕</tspan><tspan x={x + 32}>{t}</tspan>
          </text>
        ))}
      </g>
    );
    return (
      <figure className="aa-figwide" style={{ margin: '36px 0 40px' }}>
        <div style={{ overflowX: 'auto' }}>
          <svg
            viewBox="0 0 720 354"
            role="img"
            aria-label="A copy of an accounting record must pass three gates before it counts as a kept record under FTA Decision 4 of 2026. Gate one, complete and identical, from Article 3 clause 1: it passes if every page is present in the original order; it fails if only part of the document was scanned or pages are missing. Gate two, clear and legible, from Article 3 clause 2: it passes if the detail is readable on screen and the copy will not fade across the retention period, and black and white copies of colour originals are acceptable while still legible; it fails on low resolution or fading thermal paper. Gate three, accessible to the Authority, from Article 3 clause 3: it passes if the Authority can reach the file and the system holding it, with encryption keys or passwords supplied; it fails if the file is locked or the storage location is not disclosed. A copy that clears all three gates is a record the Authority will accept."
            style={{ display: 'block', width: '100%', minWidth: 640, height: 'auto' }}
          >
            <defs>
              <marker id="aa4-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#9AA3AF" />
              </marker>
            </defs>

            <rect x="16" y="20" width="200" height="44" rx="22" fill="#1A1A2E" />
            <text x="116" y="47" textAnchor="middle" style={{ fontSize: 13.5, fontWeight: 600, fill: '#fff', fontFamily: 'inherit' }}>Your original document</text>
            <path d="M 216 42 H 470" fill="none" stroke="#9AA3AF" strokeWidth="1.6" strokeDasharray="5 5" markerEnd="url(#aa4-arrow)" />
            <rect x="482" y="20" width="222" height="44" rx="4" fill="#ECF7FC" stroke="#00B0F0" strokeWidth="1.4" />
            <text x="593" y="47" textAnchor="middle" style={{ fontSize: 13.5, fontWeight: 700, fill: '#125A79', fontFamily: 'inherit' }}>A record that counts</text>

            {/* One entry per line: the renderer draws a mark per entry, so a
                phrase that wraps would get a second tick of its own. */}
            <Gate
              x={16} n="GATE 1" title="Complete and identical" art="Article 3(1)"
              passes={['Every page, in order']}
              fails={['Partial scan', 'Missing pages']}
            />
            <Gate
              x={262} n="GATE 2" title="Clear and legible" art="Article 3(2)"
              passes={['Readable on screen', 'Will not fade in storage', 'B&W of a colour original']}
              fails={['Low resolution', 'Fading thermal paper']}
            />
            <Gate
              x={508} n="GATE 3" title="Accessible to the FTA" art="Article 3(3)"
              passes={['The file and the system', 'Keys or passwords given']}
              fails={['Locked file, no key', 'Storage place unknown']}
            />

            <text x="360" y="330" textAnchor="middle" style={{ fontSize: 11.5, fill: '#525358', fontFamily: 'inherit' }}>Fail any one gate and the copy is not a kept record — whoever is holding it for you.</text>
          </svg>
        </div>
        <figcaption className="mono" style={{ fontSize: 11, color: 'var(--aa-steel)', marginTop: 10, letterSpacing: '0.06em' }}>THREE GATES A COPY MUST PASS — FTA DECISION 4 OF 2026, ARTICLES 2 AND 3</figcaption>
      </figure>
    );
  };

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>If you keep your books as scans, exports or photocopies &mdash; and almost everyone does &mdash; there is now a published standard those copies have to meet. FTA Decision No.&nbsp;4 of 2026 sets it, and it has applied since <strong>30&nbsp;July&nbsp;2026</strong>. It was published on the Authority&rsquo;s website on 20&nbsp;August.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>Since <strong>30&nbsp;July&nbsp;2026</strong>, scanned and electronic copies of accounting records must meet FTA Decision No.&nbsp;4 of 2026: complete and identical to the original, clearly legible, and open to the FTA on request.</li>
          <li><strong>Partial scans are not accepted</strong>, and paper copies must not fade while you keep them: five years under the Tax Procedures rules, seven for Corporate Tax, 15 for VAT records about real estate, longer in an audit or dispute.</li>
          <li>If records sit behind <strong>passwords or encryption</strong>, you must give the FTA the keys, and access runs to the system that holds them.</li>
        </ul>
      </div>

      <h2 style={H3}>The date to work from</h2>
      <p>Decision&nbsp;4 was issued on <strong>2&nbsp;June&nbsp;2026</strong>, approved at the FTA Board&rsquo;s 44th meeting on 30&nbsp;April. Article&nbsp;5 makes it effective on publication in the Official Gazette, and the Authority&rsquo;s own cover page gives that as <strong>30&nbsp;July&nbsp;2026</strong>.</p>
      <p>The text was published on tax.gov.ae on <strong>20&nbsp;August&nbsp;2026</strong>, alongside Decisions 7 and 13 of the same year.</p>
      <p>The date to plan against is 30&nbsp;July. That is what separates this Decision from the supplier-verification rules in Decision&nbsp;13, which start on 1&nbsp;October: these requirements already apply to the records you are keeping today, so the question is not what to put in place by a deadline but whether what you have now would stand.</p>

      <h2 style={H3}>What it actually covers</h2>
      <p>Two defined terms carry the whole Decision. An <strong>Electronic Copy</strong> is a document created, saved or converted electronically so it can be viewed, retrieved and read. A <strong>Photocopy</strong> is an identical reproduction by photocopying, scanning or photography that preserves content and form legibly. If your accounting records and commercial books exist in either form &mdash; and for most businesses that is all of them &mdash; Decision&nbsp;4 applies.</p>
      <p>Article&nbsp;2 sets three rules. Records must be <strong>complete and identical to the originals</strong>; they must be <strong>clear and easily legible</strong>; and <strong>access must be provided to the Authority on request, including access to the system</strong> in which they are held. Article&nbsp;3 then says what each of those means in practice, and that is where the surprises are.</p>

      <GateDiagram />

      <h2 style={H3}>Partial scans are out</h2>
      <p>Article&nbsp;3(1) requires the copy to be identical to the original and to <strong>include all the pages in the same order</strong>. Then, in its own sentence: <em>&ldquo;Partial scanning of any part of the document shall not be accepted.&rdquo;</em></p>
      <p>That is the line that will catch the most businesses. Scanning the first page of a multi-page supplier contract, capturing the invoice but not the annexure, filing the signature page without the schedule &mdash; all of it is ordinary practice in a busy finance function, and none of it now produces a record the Authority has to accept. It is a bright line with no materiality threshold attached to it.</p>

      <h2 style={H3}>Legible &mdash; and still legible in seven years</h2>
      <p>Article&nbsp;3(2) asks for sufficient quality and resolution that the detail is <strong>clear and easily legible when displayed on a computer screen</strong>. It also requires that the <em>&ldquo;ink and paper used must be of a quality that ensures that the Photocopy does not fade during the record-keeping period&rdquo;</em>.</p>
      <p>Read that against how long you have to keep things. Under the Tax Procedures rules the general period is <strong>five years</strong>; for Corporate Tax the Corporate Tax Law overrides it at <strong>seven</strong>. VAT records about real estate must be kept for <strong>15 years</strong> (VAT Executive Regulation, Article&nbsp;71(2)). A dispute or an audit adds four years to the five, and in a dispute you keep them until it is finally settled if that is later. The law doesn&rsquo;t say clearly that the four are also added to the seven, so if you are in a dispute or an audit, keep Corporate Tax records for eleven years to be safe. Cabinet Decision No.&nbsp;17 of 2026, in force since 1&nbsp;April&nbsp;2026, adds a further two years where a refund application made within the time limits is still undecided.</p>
      <p>Now consider a thermal till roll, which fades to blank in months, or a cheap inkjet copy of a delivery note. Neither survives five years, let alone eleven. If a document is going to be retained as paper, the fade requirement effectively forces you to scan it &mdash; and once scanned, gates one and three apply to it. One helpful concession: a <strong>black and white copy of a colour original is acceptable</strong>, provided the data stays clearly legible.</p>

      <h2 style={H3}>The part nobody expects: your passwords</h2>
      <p>Article&nbsp;3(3) is short and it is the one to read twice. Where electronic copies, or the systems holding them, <em>&ldquo;are protected by encryption or passwords, the Person must provide the encryption keys or passwords necessary to enable access to the Authority.&rdquo;</em> For photocopies, access must include <strong>the places where they are stored</strong>.</p>
      <p>Two things follow. Access runs to the <em>system</em>, not just to an export &mdash; handing over a PDF pack is not obviously the same as giving access to the accounting platform it came from. And any arrangement where nobody in the business can produce the key, because the records sit in an ex-employee&rsquo;s drive or a vendor&rsquo;s vault under someone else&rsquo;s credentials, is a compliance problem waiting for an audit notice.</p>

      <h2 style={H3}>Outsourcing does not move the responsibility</h2>
      <p>Article&nbsp;4 permits you to engage a third party to maintain the records &mdash; <em>&ldquo;provided that the Person remains legally responsible for maintaining such records and books and ensuring their safety.&rdquo;</em></p>
      <p>That is one sentence and it settles a question a lot of businesses have assumed the other way. If your books sit with an outsourced accountant, a bookkeeping platform or a document-storage provider, the obligation is still yours. Two practical consequences: your engagement terms should say who holds what, in what format, and how fast it can be produced; and you should know today whether you could actually retrieve a complete, legible, unlocked set from that provider inside the window an audit gives you.</p>

      <h2 style={H3}>Where this meets the supplier-verification rules</h2>
      <p>Decision&nbsp;4 reads like housekeeping until you put it next to <strong>FTA Decision No.&nbsp;13 of 2026</strong>, which from 1&nbsp;October requires you to verify suppliers and supplies before deducting input VAT. Article&nbsp;5(3) of that Decision tells you to <em>&ldquo;document the verification steps taken and retain supporting documents and records, enabling the Authority to verify the correctness of their implementation.&rdquo;</em></p>
      <p>Decision&nbsp;13 tells you <em>what</em> to keep. Decision&nbsp;4 tells you <em>how</em> it has to be kept. A supplier file assembled to satisfy Decision&nbsp;13 &mdash; trade licence, incorporation extract, Emirates ID, bank confirmation, a note of the risk indicators &mdash; is worth nothing if it is a set of partial scans in a password-protected folder nobody can open. And Decision&nbsp;4 is already in force while Decision&nbsp;13 is not, so the standard exists before the files do. {ilink('fta-decision-13-supplier-verification', 'We have written up Decision 13 separately →')}</p>

      <h2 style={H3}>What to do</h2>
      <ul>
        <li><strong>Test one document end to end.</strong> Pick a multi-page supplier contract from last year and try to produce it: every page, in order, legible on screen, without asking anyone outside the business for a password. What breaks is your gap.</li>
        <li><strong>Find the partial scans.</strong> Anywhere a workflow captures &ldquo;the invoice&rdquo; rather than the document, that is now non-compliant. Purchase approval and expense apps are the usual culprits.</li>
        <li><strong>Deal with thermal paper.</strong> Fuel, taxi and till receipts do not survive the retention period. Scan them on receipt or accept that they will be blank when asked for.</li>
        <li><strong>Write down who holds the keys.</strong> Every system holding accounting records, who can unlock it, and what happens when that person leaves.</li>
        <li><strong>Check your outsourcing terms.</strong> Article&nbsp;4 leaves the responsibility with you; your contract should at least give you a retrieval right and a turnaround.</li>
      </ul>

      {artNote('Written on 23 August 2026 from the FTA’s published text of Decision No. 4 of 2026, read in full. Dates verified against the FTA legislation index (issue 2 June 2026, publish 20 August 2026), the PDF’s own creation timestamp and the web server’s upload timestamp; the 30 July 2026 effective date is as stated on the Authority’s cover page, and we have not been able to inspect the Official Gazette entry itself. Retention periods are from Federal Decree-Law No. 28 of 2022 and its Executive Regulation and, for Corporate Tax, Federal Decree-Law No. 47 of 2022; the additional two years where a refund is pending is Article 3(2)(e) of Cabinet Decision No. 74 of 2023, added by Cabinet Decision No. 17 of 2026 (in force 1 April 2026) and read on 28 September 2026 in the Ministry of Finance’s consolidated text as published on the Authority’s website. Updated on 29 December 2026 to add the 15 years for real estate records (VAT Executive Regulation, Article 71(2)) and to correct how the four extra years apply. The English is an unofficial translation; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('fta-decision-13-supplier-verification', 'Supplier checks before you claim input VAT →')}</li>
          <li>{ilink('small-business-relief-evidence-test', 'Proving Small Business Relief: the evidence test →')}</li>
          <li>{link('service-bookkeeping', 'Outsourced bookkeeping →')}</li>
          <li>{link('service-audit-support', 'Audit support →')}</li>
        </ul>
      </div>
    </div>
  );
}

function ERAmendments2026Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const TD = { verticalAlign: 'top' };
  const NUM = { whiteSpace: 'nowrap', verticalAlign: 'top' };

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Cabinet Decision No.&nbsp;149 of 2026 was issued on <strong>1&nbsp;September</strong> and amends the VAT Executive Regulation from <strong>1&nbsp;October&nbsp;2026</strong> &mdash; the same day FTA Decision&nbsp;13 started. It touches twelve points. Most are narrow. Three are not: input VAT on purchases paid in <strong>cash</strong> above a threshold the Minister has since set at AED&nbsp;100,000 a supply, from 1&nbsp;January&nbsp;2027; <strong>staff accommodation</strong> taken out of the rule that keeps input VAT on mandatory employee benefits recoverable; and, from the first tax year beginning after 1&nbsp;October&nbsp;2027, a <strong>partial-exemption ratio</strong> that runs on turnover instead of on input tax. This page goes through every amended article against the Ministry&rsquo;s consolidated text, with the date each one bites.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In force since 1 October 2026 &middot; where things stand (updated 21 December 2026)</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>Cash.</strong> The threshold is set: Ministerial Decision No.&nbsp;256 of 2026 fixes AED&nbsp;100,000 a supply, and AED&nbsp;1,000,000 for all cash-paid supplies in twelve consecutive months, for supplies dated on or after 1&nbsp;January&nbsp;2027. {ilink('cash-payments-input-vat-2027', 'The detail →')}</li>
          <li><strong>Staff accommodation</strong> is outside the exception for mandatory benefits unless a MoHRE decision or directive requires it; housing under a contract or policy now has to meet the accommodation case in FTA Decision&nbsp;17.</li>
          <li><strong>Composite supplies, medical products and the Capital Assets Scheme</strong> rules in the amended Regulation have applied since 1&nbsp;October.</li>
          <li><strong>Partially exempt?</strong> The turnover-based ratio starts with the first tax year commencing after 1&nbsp;October&nbsp;2027. This year&rsquo;s figures are the ones to model it on.</li>
        </ul>
      </div>

      <h2 style={H3}>Every change, and when it applies</h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table className="aa-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th scope="col" className="aa-num" style={{ whiteSpace: 'nowrap' }}>Article</th>
              <th scope="col">What changes</th>
              <th scope="col" style={{ whiteSpace: 'nowrap' }}>From</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="aa-num" style={NUM}><strong>54(3)</strong> new</td><td style={TD}>No input tax recovery on a supply whose value exceeds the amount set by the Minister, where the consideration is paid or intended to be paid in cash (AED 100,000 a supply, and AED 1,000,000 in twelve months, for supplies from 1 January 2027: Ministerial Decision No. 256 of 2026)</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>53(1)(c)(1)</strong></td><td style={TD}>Benefits that labour legislation makes mandatory &mdash; now expressly including financial and non-financial free zones &mdash; stay recoverable, <em>except employee accommodation</em>, unless MoHRE decisions or directives make it mandatory</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>53(1)(c)(2)</strong></td><td style={TD}>Benefits provided under a contract or documented policy stay recoverable &ldquo;in accordance with the cases and conditions specified by the Authority&rdquo; &mdash; now six cases, set by FTA Decision No.&nbsp;17 of 2026</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>4(6)</strong> new</td><td style={TD}>A supply whose components are interconnected and cannot be separated may not be treated as multiple supplies; it is a single composite supply, taxed as its principal component</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>41(4)</strong></td><td style={TD}>Zero-rating covers &ldquo;any medical product as specified in a decision issued by the Cabinet&rdquo;, replacing the separate pharmaceutical-products and medical-equipment paragraphs</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>57(1)</strong></td><td style={TD}>A Capital Asset is &ldquo;a business asset with a cost amounting to AED&nbsp;5,000,000 or more&rdquo;, in place of &ldquo;a single item of expenditure&rdquo; of that amount</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>29(5)</strong></td><td style={TD}>Profit-margin scheme: purchase costs and fees count towards the purchase price only where the input tax on them is not recoverable</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>52(2)</strong></td><td style={TD}>A person is &ldquo;outside the State&rdquo; if present for less than 30 days (was &ldquo;less than a month&rdquo;) and the presence is not effectively connected with the supply</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>60(1)(a)</strong></td><td style={TD}>The words &ldquo;Tax Credit Note&rdquo; must be displayed on the credit note (the text previously said &ldquo;on the invoice&rdquo;)</td><td style={NUM}>1 Oct 2026</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>55(6), 55(7)</strong></td><td style={TD}>The standard apportionment ratio moves from input tax to the value of supplies, with capital-asset sales and reverse-charge receipts excluded</td><td style={NUM}>First tax year starting after 1 Oct 2027</td></tr>
            <tr><td className="aa-num" style={NUM}><strong>55(19)</strong> new</td><td style={TD}>Government entities and charities keep the input-tax ratio</td><td style={NUM}>First tax year starting after 1 Oct 2027</td></tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 16, fontSize: 15, color: 'var(--aa-steel-700)' }}>Article numbers are those of Cabinet Decision No.&nbsp;52 of 2017 as consolidated. The English text is the Ministry&rsquo;s unofficial translation; the Arabic governs.</p>

      <h2 style={H3}>Cash: the threshold Decision&nbsp;13 pointed at</h2>
      <p>When we wrote up {ilink('fta-decision-13-supplier-verification', 'FTA Decision 13')} in August, its payment condition pointed at a cash threshold &ldquo;specified in the applicable Tax legislation&rdquo; that we could not find in the VAT Law or the Tax Procedures Law. It now has a home. New Clause&nbsp;3 of Article&nbsp;54 reads, in the Ministry&rsquo;s translation:</p>
      <blockquote style={{ margin: '18px 0', padding: '14px 20px', borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', fontSize: 16 }}>
        &ldquo;Input Tax may not be recovered on any supply which has a value exceeding the amount specified in a decision issued by the Minister where the consideration is paid or intended to be paid in cash, in accordance with the controls specified in that decision.&rdquo;
      </blockquote>
      <p>Three things in that sentence deserve a slow read. The <strong>amount is not in the Regulation</strong>; it comes in a decision of the Minister of Finance that had not been published when this was written. The block attaches where consideration is paid <strong>&ldquo;or intended to be paid&rdquo;</strong> in cash &mdash; so the test is at the point of claim, not at settlement, and an invoice you plan to settle in cash is caught before a note has changed hands. And the clause is a stand-alone bar on recovery: it does not depend on tax evasion in the chain the way Article&nbsp;54&nbsp;bis does. Decision&nbsp;13 asks you to document a commercial reason for paying cash; from 1&nbsp;October, above the Minister&rsquo;s figure and subject to whatever controls that decision sets, the input tax is simply not recoverable.</p>
      <p><strong>Update, 21 December 2026 &mdash; the figure.</strong> Ministerial Decision No.&nbsp;256 of 2026, issued on 25&nbsp;November, sets the amount at <strong>AED&nbsp;100,000</strong> for each supply and, separately, <strong>AED&nbsp;1,000,000</strong> for all supplies paid, or intended to be paid, in cash during twelve consecutive months. It applies to supplies with a date of supply on or after 1&nbsp;January&nbsp;2027. Its controls define cash by traceability &mdash; any means that does not let the transfer be verified through a licensed financial institution &mdash; forbid splitting a supply or its payment to stay under the figure, and require evidence of the payment method on request. {ilink('cash-payments-input-vat-2027', 'Ministerial Decision 256, explained →')}</p>
      <p>With the figure known, the practical point is plain: a business that pays suppliers in cash above small sums needs a written position now, and a way of flagging those invoices in the purchase ledger so that the claim is not made by default.</p>

      <h2 style={H3}>Staff accommodation</h2>
      <p>Article&nbsp;53 lists the input tax that cannot be recovered. Since 2018, goods and services bought for employees&rsquo; personal benefit have been blocked. The exceptions now number four: where labour law makes providing them mandatory; where a contract or documented policy provides them, from 1&nbsp;October only in the cases and on the conditions the Authority specifies; health insurance within stated limits; and deemed supplies. The first two are rewritten. The first now covers benefits mandatory &ldquo;under the applicable labour legislation in the State or any free zone, including financial and non-financial free zones&rdquo; &mdash; which settles a point for DIFC and ADGM employers &mdash; but it then carves out <strong>accommodation provided by the employer to its employees</strong>, &ldquo;unless the provision of such accommodation is mandatory pursuant to the decisions or directives issued by the Ministry of Human Resources and Emiratisation&rdquo;.</p>
      <p>The second exception, for contractual and documented-policy benefits, loses its own test (&ldquo;in order that they may perform their role and it can be proven to be normal business practice&rdquo;) and instead applies &ldquo;in accordance with the cases and conditions specified by the Authority&rdquo;. </p>
      <p><strong>Update, 28 September 2026.</strong> The Authority has now specified them. FTA Decision No.&nbsp;17 of 2026, issued on 9&nbsp;September and in force from 1&nbsp;October, lists six cases &mdash; transport, food and drink for staff living in remote areas, accommodation, up to 30 days&rsquo; housing for new employees, phones and home internet, and parking &mdash; each with conditions that must all be met. Accommodation provided under a contract or policy has five conditions, among them that the housing is related to the operational requirements of the work and not part of the employee&rsquo;s benefits or ordinary compensation, that the employee cannot take a cash allowance instead, and that it is for the employee alone unless the employee is required to live permanently near the workplace; a new employee&rsquo;s temporary stay of no more than 30 days has a lighter case of its own. {ilink('fta-decision-17-employee-benefits-input-vat', 'The six cases, condition by condition →')}</p>
      <p>The businesses this reaches are the ones that house people as a matter of course &mdash; construction, hospitality, manufacturing, facilities management, any employer running labour accommodation or staff housing. The question for each of them is whether the housing is <em>mandatory under a MoHRE decision or directive</em> for the workers concerned, or provided by contract or policy. Only the first keeps the input tax without further conditions; the second now has to meet every condition of Decision&nbsp;17&rsquo;s accommodation case, or of its 30-day case for a new employee&rsquo;s temporary housing. That is a fact about your workforce and your paperwork, not about the Regulation, and it is the first thing to establish.</p>

      <h2 style={H3}>One price, one supply</h2>
      <p>Article&nbsp;4 already said when a bundle is a single composite supply (one price, one supplier, components that would be unnatural to split) and that a bundle failing those tests is multiple supplies. New Clause&nbsp;6 closes the door from the other side: a taxable person <strong>may not</strong> treat a supply as multiple supplies &ldquo;if the nature of the supply and its economic substance demonstrate that these components are interconnected and cannot be separated&rdquo;. In that case it is a single composite supply and takes the treatment of its principal component.</p>
      <p>The obvious target is pricing that separates a zero-rated or exempt element from a standard-rated one to lower the tax on a package. The Regulation now says substance decides, not the invoice layout. If you sell bundles &mdash; equipment with installation, a course with materials, accommodation with services &mdash; the review is whether the elements genuinely stand alone, and whether the tax treatment you apply follows the principal component when they do not.</p>

      <h2 style={H3}>Medical products</h2>
      <p>Article&nbsp;41(4) zero-rated pharmaceutical products and medical equipment as specified in Cabinet decisions. Both paragraphs are replaced by one: &ldquo;any medical product as specified in a decision issued by the Cabinet&rdquo;. The Ministry describes the change as aligning the VAT text with the updated legislative framework for the healthcare sector. The zero rate is not withdrawn &mdash; the goods that qualify are those a Cabinet decision names &mdash; and the residual paragraph for other goods necessary to zero-rated healthcare services is kept. For pharmacies, distributors and clinics the question is which Cabinet decision now carries the list, and that is one to watch rather than assume.</p>

      <h2 style={H3}>The Capital Assets Scheme</h2>
      <p>Article&nbsp;57 defined a Capital Asset as &ldquo;a single item of expenditure of the Business amounting to AED&nbsp;5,000,000 or more&rdquo;. It now reads &ldquo;a business asset with a cost amounting to AED&nbsp;5,000,000 or more&rdquo;, excluding tax, with the same useful-life tests: ten years for a building or part of one, five years for anything else. The staged-payment rule that aggregates smaller sums for a building or an installed asset is unchanged. The Ministry calls this a clarification for consistency with the Decree-Law, which defines Capital Assets as &ldquo;business assets designated for long-term use&rdquo;. The practical reading is that the scheme follows the <em>asset</em> and its cost, however the spend was invoiced &mdash; worth checking against how your fixed-asset register groups capitalised costs.</p>

      <h2 style={H3}>Three smaller ones</h2>
      <ul>
        <li><strong>Profit margin, Article&nbsp;29(5).</strong> The purchase price of second-hand goods, antiques and collectors&rsquo; items includes purchase costs and fees only &ldquo;provided that the Input Tax on such costs or fees, where incurred, is not recoverable&rdquo; under Article&nbsp;54 of the Decree-Law. A cost whose VAT you have recovered cannot also shrink the margin.</li>
        <li><strong>Outside the State, Article&nbsp;52(2).</strong> For the recovery rule on financial services supplied to non-residents, a person is outside the State if present for <strong>less than 30 days</strong> and the presence is not effectively connected with the supply. The old text said &ldquo;less than a month&rdquo;.</li>
        <li><strong>Credit notes, Article&nbsp;60(1)(a).</strong> The words &ldquo;Tax Credit Note&rdquo; must be clearly displayed on the credit note. The previous text said &ldquo;on the invoice&rdquo;; nothing changes in practice.</li>
      </ul>

      <h2 style={H3}>2027: the apportionment ratio moves from costs to sales</h2>
      <p>This is the largest change and the one with the longest fuse. A business that makes both taxable and exempt supplies recovers input tax on its shared costs &mdash; rent, IT, audit fees &mdash; in proportion. Today, under Article&nbsp;55(7) and as the FTA&rsquo;s apportionment guide sets it out, the proportion is <strong>a&nbsp;&divide;&nbsp;(a&nbsp;+&nbsp;b)</strong>: input tax wholly attributable to taxable supplies over the sum of that and input tax wholly attributable to exempt supplies, rounded to a whole number, applied to the residual. From the first tax year commencing after 1&nbsp;October&nbsp;2027 the ratio is <strong>the value of supplies under Article&nbsp;54(1) of the Decree-Law over the total value of all supplies</strong> &mdash; broadly taxable turnover over total turnover &mdash; with the sale of capital assets and reverse-charge receipts under Article&nbsp;48 left out of the calculation, again rounded to a whole number.</p>
      <p>The same costs can therefore give a different answer, in either direction. Take a business with AED&nbsp;300,000 of input tax on costs used only for taxable supplies, AED&nbsp;100,000 on costs used only for exempt supplies, and AED&nbsp;60,000 on shared overheads:</p>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table className="aa-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th scope="col">Method</th>
              <th scope="col">Ratio</th>
              <th scope="col" className="aa-num">Percentage</th>
              <th scope="col" className="aa-num">Of AED 60,000 residual</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={TD}>Current &mdash; input tax</td><td style={TD}>300,000 &divide; (300,000 + 100,000)</td><td className="aa-num">75%</td><td className="aa-num">AED&nbsp;45,000</td></tr>
            <tr><td style={TD}>From 2027 &mdash; supplies, if taxable turnover is AED&nbsp;8m of AED&nbsp;10m</td><td style={TD}>8,000,000 &divide; 10,000,000</td><td className="aa-num">80%</td><td className="aa-num">AED&nbsp;48,000</td></tr>
            <tr><td style={TD}>From 2027 &mdash; supplies, if taxable turnover is AED&nbsp;6m of AED&nbsp;10m</td><td style={TD}>6,000,000 &divide; 10,000,000</td><td className="aa-num">60%</td><td className="aa-num">AED&nbsp;36,000</td></tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 16 }}>A business whose exempt activity is large in turnover but cheap to run &mdash; a landlord with residential lets beside commercial ones, say &mdash; recovers less under the new ratio. One whose exempt activity is small in turnover but costly to run recovers more. Neither is a rounding difference, and the annual wash-up and the actual-use adjustment in Article&nbsp;55 continue to sit on top of whichever ratio applies. Government entities and charities are taken out of the switch by new Clause&nbsp;19 and keep an input-tax ratio.</p>
      <p><strong>On the date.</strong> &ldquo;The first Tax year commencing after 1&nbsp;October&nbsp;2027&rdquo; is later than it sounds. A tax year under Article&nbsp;55 follows the registration stagger, not the financial year: a monthly filer&rsquo;s tax year is the calendar year, and a quarterly filer&rsquo;s ends on 31&nbsp;January, the last day of February or 31&nbsp;March. So, in the ordinary case, a monthly filer moves to the new ratio on <strong>1&nbsp;January&nbsp;2028</strong> and a quarterly filer between 1&nbsp;February and 1&nbsp;April&nbsp;2028; a registrant on a twelve-month tax period moves at the start of its first such period after 1&nbsp;October&nbsp;2027. That is time enough to model it &mdash; and, where the standard method would not give a fair result, to consider whether one of the special methods the FTA already approves on application would.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Decide your cash position in writing</strong> and tag cash-settled purchase invoices in the ledger, so that from 1&nbsp;January&nbsp;2027 the claim above AED&nbsp;100,000 a supply, or past AED&nbsp;1,000,000 in twelve months, is excluded rather than corrected later.</li>
        <li><strong>List every case where you recover VAT on staff accommodation</strong>, and for each one establish whether the housing is mandatory under a MoHRE decision or directive, or provided under contract or policy. Only the first keeps the recovery without further conditions from 1&nbsp;October; the second has to meet case&nbsp;3 of FTA Decision&nbsp;17, or case&nbsp;4 where a new employee&rsquo;s temporary housing lasts no longer than 30 days.</li>
        <li><strong>Test the other staff benefits you recover VAT on</strong> &mdash; transport, meals, phones, parking &mdash; against Decision&nbsp;17&rsquo;s cases, and look for any option to take cash instead in offer letters and HR policies.</li>
        <li><strong>Review bundled pricing</strong> for any package whose elements carry different rates, and record why the elements do or do not stand alone.</li>
        <li><strong>If you sell medical products</strong>, identify the Cabinet decision the zero rate now points to before the next return.</li>
        <li><strong>If you are partially exempt</strong>, run this year&rsquo;s numbers through both ratios. You have until 2028 &mdash; enough time to model it and, if the standard method will not reflect your actual use, to apply for a special method before it bites.</li>
      </ul>
      <p>Our {link('service-vat-filing', 'VAT return filing')} work covers the apportionment calculation and the annual wash-up; the {link('service-vat', 'VAT page')} has the checker for whether you need to be registered at all.</p>

      {artNote('Written on 11 September 2026 from the consolidated English text of Cabinet Decision No. 52 of 2017 and its amendments published by the Ministry of Finance in September 2026, which incorporates Cabinet Decision No. 149 of 2026 (issued 1 September 2026, in force 1 October 2026; the Article 55 apportionment provisions apply from the first tax year commencing after 1 October 2027), and from the Ministry’s announcement of the amendments on 8 September 2026 as reported. The current standard apportionment formula is as set out in the FTA’s VAT Guide on Input Tax Apportionment (VATGIT1). At the date of writing the Minister of Finance’s decision setting the cash-payment threshold had not been published and the FTA had issued no guidance on the amendments. The English text is not an official translation; the Arabic governs. Updated on 28 September 2026 to add FTA Decision No. 17 of 2026, which specifies the cases and conditions under Article 53(1)(c)(2), read in the Authority’s published text; the Minister’s cash-threshold decision had still not been published at that date. Updated on 21 December 2026 for Ministerial Decision No. 256 of 2026 (issued 25 November 2026), which sets the threshold for supplies dated on or after 1 January 2027. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('fta-decision-17-employee-benefits-input-vat', 'Staff benefits and input VAT: the six cases →')}</li>
          <li>{ilink('fta-decision-13-supplier-verification', 'Decision 13: supplier checks before you claim input VAT →')}</li>
          <li>{ilink('uae-tax-changes-october-2026', 'Every UAE tax and reporting date in October 2026 →')}</li>
          <li>{ilink('uae-vat-guide-dubai', 'The UAE VAT guide →')}</li>
          <li>{link('service-vat-filing', 'VAT return filing →')}</li>
          <li>{link('tool-vat', 'UAE VAT calculator →')}</li>
        </ul>
      </div>
    </div>
  );
}

function CTExemptionApplications2026Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const TD = { verticalAlign: 'top' };
  const NUM = { whiteSpace: 'nowrap', verticalAlign: 'top' };

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>FTA Decision No.&nbsp;15 of 2026 was issued on <strong>8&nbsp;September</strong> and has applied since <strong>15&nbsp;September&nbsp;2026</strong>. It replaces FTA Decision No.&nbsp;7 of 2023, the procedure every exempt fund, pension scheme and exempt-owned company has followed for three years. The window to apply for exemption is longer &mdash; <strong>90 business days</strong> after the tax period ends, not 60. And there are three catch-up deadlines for periods that have already passed: <strong>31&nbsp;October&nbsp;2026</strong> for companies wholly owned by a government entity, now closed, and <strong>31&nbsp;December&nbsp;2026</strong> for two more.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In force since 15 September 2026 &middot; the dates (updated 21 December 2026)</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>31&nbsp;October&nbsp;2026</strong> (passed) &mdash; was the last day for a UAE company wholly owned and controlled by a government entity or a government controlled entity to apply for exemption for any tax period that ended before 1&nbsp;January&nbsp;2026 (Art.&nbsp;3(5)).</li>
          <li><strong>31&nbsp;December&nbsp;2026</strong> &mdash; the catch-ups still open: foreign companies owned by exempt owners that are eligible with retrospective effect (Art.&nbsp;3(2)(a)), and qualifying limited partnerships and their companies for 2025 periods ending on or before 31&nbsp;August&nbsp;2026 (Art.&nbsp;3(3)).</li>
          <li><strong>Every other application</strong> &mdash; after the tax period ends and within 90 business days of its end (Art.&nbsp;3(1)). Work the date out from the federal holiday list for that year.</li>
        </ul>
      </div>

      <h2 style={H3}>Who has to apply at all</h2>
      <p>Article&nbsp;4 of the Corporate Tax Law lists nine kinds of exempt person. Some never apply to the Authority: government entities, government controlled entities, and extractive and non-extractive natural resource businesses that meet their own conditions under Articles&nbsp;7 and&nbsp;8. Qualifying public benefit entities register but do not apply. The rest must apply to the Authority before the exemption runs, and this Decision is the procedure for them:</p>
      <ul>
        <li><strong>Qualifying investment funds</strong> &mdash; paragraph (f).</li>
        <li><strong>Public and regulated private pension or social security funds</strong> &mdash; paragraph (g).</li>
        <li><strong>UAE companies wholly owned and controlled by one of those, or by a government entity or government controlled entity</strong>, that carry on the owner&rsquo;s activity, only hold assets or invest funds for it, or only do what is ancillary to it &mdash; paragraph (h).</li>
        <li><strong>Anyone exempted by Cabinet decision</strong> &mdash; paragraph (i). That now includes foreign companies wholly owned by exempt owners (Cabinet Decision No.&nbsp;55 of 2025) and certain sports entities (Cabinet Decision No.&nbsp;1 of 2026).</li>
        <li><strong>Qualifying limited partnerships, and companies they wholly own</strong>, under Article&nbsp;5 of Cabinet Decision No.&nbsp;34 of 2025.</li>
      </ul>

      <h2 style={H3}>What changed, side by side</h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table className="aa-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Decision 7 of 2023</th>
              <th scope="col">Decision 15 of 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={TD}><strong>Window to apply</strong></td><td style={TD}>Within 60 business days from the end of the tax period in which the conditions were met</td><td style={TD}>After the end of that tax period and no later than <strong>90 business days</strong> after it (Art.&nbsp;3(1))</td></tr>
            <tr><td style={TD}><strong>Business day</strong></td><td style={TD}>Not defined in the Decision</td><td style={TD}>Any day except weekends and official holidays of the Federal Government (Art.&nbsp;1)</td></tr>
            <tr><td style={TD}><strong>Subsidiaries of funds and exempt companies</strong></td><td style={TD}>No sequencing rule</td><td style={TD}>May apply once the owner has applied; no decision until the owner&rsquo;s application is approved (Art.&nbsp;3(4))</td></tr>
            <tr><td style={TD}><strong>Periods already past</strong></td><td style={TD}>No catch-up</td><td style={TD}>31&nbsp;October&nbsp;2026 for government-owned companies; 31&nbsp;December&nbsp;2026 for two other groups (Art.&nbsp;3(2), (3), (5))</td></tr>
            <tr><td style={TD}><strong>Registration</strong></td><td style={TD}>Fixed dates: 1&nbsp;October&nbsp;2023 and 1&nbsp;June&nbsp;2024</td><td style={TD}>The timelines in FTA Decision No.&nbsp;3 of 2024 (Art.&nbsp;2(1))</td></tr>
            <tr><td style={TD}><strong>Annual declaration</strong></td><td style={TD}>The Authority &ldquo;may request&rdquo; one confirming the conditions are still met (Art.&nbsp;2(4))</td><td style={TD}>Not repeated</td></tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 16, fontSize: 15, color: 'var(--aa-steel-700)' }}>Article numbers are those of each Decision. The English texts are the Authority&rsquo;s unofficial translations; the Arabic governs.</p>

      <h2 style={H3}>31 October: government-owned companies</h2>
      <p>This window has now closed. Article&nbsp;3(5) let a UAE company that is <strong>wholly owned and controlled by a government entity or a government controlled entity</strong> apply for exemption for <strong>any tax period that ended before 1&nbsp;January&nbsp;2026</strong>, provided it met the conditions in that period &mdash; and the application must be in by <strong>31&nbsp;October&nbsp;2026</strong>.</p>
      <p>Under the 2023 Decision, a company in that position had 60 business days after each year-end. For a 31&nbsp;December&nbsp;2024 year-end that window closed in the spring of 2025, and for a 2025 year-end it has closed too. The catch-up reopens both, and any period back to the start of Corporate Tax, in one filing window. If approved, the exemption runs from the start of the tax period named in the application (Art.&nbsp;3(6)).</p>
      <p>Two details matter in practice. The clause is written as an exception to the parent-first rule in Article&nbsp;3(4), which makes sense: a government entity does not itself apply for exemption, so there is no parent application to wait for. And the conditions are the ordinary paragraph (h) conditions &mdash; wholly owned and controlled, and doing the owner&rsquo;s work, holding its assets or doing only what is ancillary to it &mdash; tested for each period you name, on the facts of that period.</p>

      <h2 style={H3}>31 December: two more catch-ups</h2>
      <ul>
        <li><strong>Foreign companies owned by exempt owners.</strong> Cabinet Decision No.&nbsp;55 of 2025 extended the exemption to foreign-incorporated companies wholly owned by exempt owners such as government entities, government controlled entities, qualifying investment funds and public pension funds, where they meet the conditions. Where such a company is eligible to apply with retrospective effect, the FTA Decision sets <strong>31&nbsp;December&nbsp;2026</strong> as the last day to do so (Art.&nbsp;3(2)(a)).</li>
        <li><strong>Qualifying limited partnerships.</strong> A partnership, or a company wholly owned by one, entitled to apply under Article&nbsp;5 of Cabinet Decision No.&nbsp;34 of 2025, for tax periods that began in 2025 and ended on or before 31&nbsp;August&nbsp;2026, must apply by <strong>31&nbsp;December&nbsp;2026</strong> (Art.&nbsp;3(3)). The stakes are unusual here. Under Article&nbsp;5(8) of the Cabinet Decision, a partnership that does not apply during the first tax period the Decision applies to it loses the exemption for that period <em>and the four after it</em>.</li>
      </ul>
      <p>For Cabinet decisions issued from 1&nbsp;January&nbsp;2026 that apply retrospectively, the window is 90 business days from the end of the tax period in which the decision was issued (Art.&nbsp;3(2)(b)). Cabinet Decision No.&nbsp;1 of 2026 on sports entities &mdash; issued on 12&nbsp;January&nbsp;2026 and effective from 1&nbsp;June&nbsp;2023 &mdash; is the case in point: for a calendar-year entity, the tax period in which it was issued is 2026, so the deadline is 90 business days after 31&nbsp;December&nbsp;2026.</p>

      <h2 style={H3}>The new clock</h2>
      <p>Ninety business days after the tax period ends, and the application is made <strong>after</strong> it ends, not during it. Business days exclude weekends and federal holidays, so the calendar date moves with the holidays: for a tax period ending 31&nbsp;December&nbsp;2026 the deadline falls around mid-May 2027, depending on how the holidays fall that spring. Work the date out from the published holiday list for your year rather than counting calendar days.</p>
      <p>Article&nbsp;5 applies the new Decision to every application submitted from 15&nbsp;September&nbsp;2026, for tax periods back to June 2023. Read literally, that covers a period whose 60-day window had already closed under the old Decision but whose 90-day window had not &mdash; a year-end in the late spring of 2026, for example. That is our reading of the text, not a published position of the Authority. If your case turns on it, confirm it before relying on it.</p>

      <h2 style={H3}>Parent first</h2>
      <p>A company wholly owned by a qualifying investment fund, a pension fund or an exempt subsidiary may apply for its own exemption once the owner has applied, and the Authority will not decide it until the owner&rsquo;s application is approved (Art.&nbsp;3(4)). The same applies to paragraph (i) companies owned by those. For a group, the order of filing is now a matter of rule: the top of the chain applies first, a subsidiary may apply once its owner has, and the subsidiary&rsquo;s application is not decided until the owner&rsquo;s is approved.</p>

      <h2 style={H3}>When the exemption starts</h2>
      <p>From the start of the tax period named in the application, if approved (Art.&nbsp;3(6)). Article&nbsp;3(7) lets the Authority set another date in listed cases, rewritten from the 2023 text:</p>
      <ul>
        <li>The registration showed the wrong tax period &mdash; the exemption starts from the correct one.</li>
        <li>The company was <strong>acquired mid-period</strong> by a government entity, government controlled entity, fund or pension fund &mdash; the exemption starts from the beginning of a tax period that commences after every condition is met, so the tax period in which the acquisition happens is not covered.</li>
        <li>The application named the wrong period, and the evidence shows the conditions were met in the following one &mdash; the exemption starts from the start of that following period.</li>
        <li>The law granting the exemption is retrospective &mdash; the exemption starts from the start of the tax period in which the conditions were met.</li>
      </ul>

      <h2 style={H3}>What the Decision leaves out</h2>
      <p>The 2023 Decision allowed the Authority to ask an exempt person for an annual declaration that it still met the conditions. The new Decision does not repeat that clause. The underlying rule in Article&nbsp;4(5) of the Law has not moved: an exempt person that fails a condition at any time in a tax period ceases to be exempt from the start of that period. The evidence that the conditions held all year is still yours to keep, whether or not anyone asks for it.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>If your company is wholly owned by a government entity or a government controlled entity</strong>, the Article&nbsp;3(5) catch-up for periods that ended before 1&nbsp;January&nbsp;2026 closed on 31&nbsp;October; for every later period, apply within the ordinary 90 business days.</li>
        <li><strong>If you are a foreign company owned by an exempt owner, or a qualifying limited partnership</strong>, the deadline is 31&nbsp;December&nbsp;2026: for the partnership, a missed first period costs five.</li>
        <li><strong>If you run a group under a fund or pension scheme</strong>, file the owner first, then the subsidiaries.</li>
        <li><strong>For every tax period from here on</strong>, the date to diarise is 90 business days after the year-end, worked out from that year&rsquo;s holiday list.</li>
      </ul>
      <p>Our {link('service-ct-filing', 'Corporate Tax filing')} work covers registration and exemption applications; the {link('service-corporate-tax', 'Corporate Tax page')} has the estimator for a taxable year.</p>

      {artNote('Written on 24 September 2026 from the Federal Tax Authority’s published text of Decision No. 15 of 2026 (issued 8 September 2026, in force 15 September 2026), compared with FTA Decision No. 7 of 2023, which it repeals; Articles 4 and 51 of Federal Decree-Law No. 47 of 2022 as consolidated by the Ministry of Finance; Articles 5 and 9 of Cabinet Decision No. 34 of 2025; and Cabinet Decision No. 1 of 2026. The scope of Cabinet Decision No. 55 of 2025 is as described in the Ministry of Finance’s announcement of 20 May 2025; we have not read that Decision in primary text. The English texts are unofficial translations; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('uae-tax-changes-october-2026', 'Every UAE tax and reporting date in October 2026 →')}</li>
          <li>{ilink('uae-corporate-tax-guide-sme', 'The Corporate Tax guide for SMEs →')}</li>
          <li>{link('service-ct-filing', 'Corporate Tax return filing →')}</li>
          <li>{link('service-corporate-tax', 'UAE Corporate Tax →')}</li>
        </ul>
      </div>
    </div>
  );
}

function EmployeeBenefitsInputTax2026Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  // Stacked blocks rather than tables: the conditions are sentences, and a
  // two-column table squeezes them into a strip on a phone.
  const ROUTES = [
    { k: '(1) Required by labour law', covers: 'Benefits that labour legislation in the State or any free zone, financial free zones included, makes mandatory.', now: 'Accommodation is excluded, unless a MoHRE decision or directive makes providing it mandatory.' },
    { k: '(2) Contract or documented policy', covers: 'Benefits provided under a contractual obligation or a documented policy.', now: 'In the cases, and on the conditions, set by FTA Decision No. 17 of 2026: six cases, every condition met.' },
    { k: '(3) Health insurance', covers: 'Health insurance, enhanced cover included, for employees and family up to one spouse and three children under eighteen.', now: 'Unchanged.' },
    { k: '(4) Deemed supplies', covers: 'Goods or services whose provision is a deemed supply under the Decree-Law, on which the employer accounts for output tax (Article 11 of the Decree-Law).', now: 'Unchanged.' },
  ];
  const CASES = [
    { k: 'Transport', art: 'Art. 2(1)', c: [
      'Only between home and the workplace or clients’ premises, or for other purposes directly related to the job.',
      'Not used for the employee’s personal benefit.',
      'The employee cannot opt for a cash allowance or other financial compensation instead.'] },
    { k: 'Food and drink', art: 'Art. 2(2)', c: [
      'The employee lives in a remote, distant or isolated area.',
      'No appropriate facilities for preparing food at the employee’s residence or workplace, as the case may be, and no nearby restaurants or outlets where food and drink can easily be obtained.',
      'Directly linked to the work or residence period the job requires.',
      'No option of a cash allowance instead.'] },
    { k: 'Accommodation', art: 'Art. 2(3)', c: [
      'No option of a cash allowance or financial compensation instead.',
      'Related to the operational requirements of the work, and not part of the employee’s benefits or ordinary compensation.',
      'The work requires the employee to live near the workplace, the site or the client.',
      'For the employee alone, with no family or other personal use — unless the employee must live permanently near the workplace so that it is their usual residence.',
      'Commensurate with the job and basic residency needs, with no significant recreational or personal elements.'] },
    { k: 'New employees’ housing', art: 'Art. 2(4)', c: [
      'Temporary, for no longer than 30 days.',
      'Commensurate with the job and basic residency needs.'] },
    { k: 'Phones and internet', art: 'Art. 2(5)', c: [
      'Mobile phones, airtime, data packages and home internet are necessary for the job, including outside normal hours or away from the workplace.',
      'Used for work, with any personal use incidental and insignificant.',
      'A documented internal policy sets out the permitted use and the consequences of unauthorised use.',
      'Reasonable monitoring of use and of compliance with the policy, with records kept where there is unauthorised use.'] },
    { k: 'Parking', art: 'Art. 2(6)', c: [
      'Parking fees for spaces allocated to employees, incurred solely for business purposes, directly related to the employee’s duties or to business visits and related assignments.',
      'A documented internal policy on when parking is reimbursed and how it is approved.',
      'Documents proving payment kept, such as receipts showing the date, time, amount and the tax paid.'] },
  ];
  const ROW = { padding: '16px 0', borderBottom: '1px solid var(--aa-rule)' };
  const HEAD = { fontFamily: 'var(--aa-font-sans)', fontWeight: 'var(--aa-w-semibold)', textTransform: 'none', letterSpacing: 'normal', display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 12px', fontSize: 17, margin: 0 };
  const REF = { fontSize: 12, color: 'var(--aa-steel-700)', letterSpacing: '0.04em' };

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>FTA Decision No.&nbsp;17 of 2026 was issued on <strong>9&nbsp;September</strong> and took effect on <strong>1&nbsp;October&nbsp;2026</strong>, the same day as the amended Article&nbsp;53 of the VAT Executive Regulation. From that day, the exception that keeps input VAT on benefits given to staff under a contract or documented policy recoverable applies only &ldquo;in accordance with the cases and conditions specified by the Authority&rdquo;. This Decision is those cases. There are <strong>six</strong>: transport, food and drink for staff living in remote areas, accommodation, up to 30 days&rsquo; housing for new employees, phones and home internet, and parking. Each comes with conditions, and <strong>all</strong> of them must be met. Three of the cases share a test worth checking first: the employee must not be able to take cash instead.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In force since 1 October 2026 &middot; what to keep doing (updated 21 December 2026)</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>Supplies from 1&nbsp;October follow the six cases.</strong> Where a return period straddles 1&nbsp;October, split the staff-benefit input tax by date of supply before you claim it, on our reading; check the returns already filed for those periods.</li>
          <li><strong>Remove any cash alternative</strong> from offer letters and policies where you rely on the transport, food or accommodation case, and record the operational reason for any housing in the contract or policy.</li>
          <li><strong>The phone, internet and parking policies</strong> have to exist, and be working, for the period the claim covers.</li>
        </ul>
      </div>

      <h2 style={H3}>Where the Decision sits</h2>
      <p>Article&nbsp;53(1)(c) of the Executive Regulation blocks input tax on goods and services bought &ldquo;to be used by employees for no charge to them and for their personal benefit including the provision of entertainment services&rdquo;. Four exceptions let it back in, and from 1&nbsp;October two of them read differently:</p>
      <div style={{ marginTop: 8, borderTop: '1px solid var(--aa-rule)' }}>
        {ROUTES.map((r) => (
          <div key={r.k} style={ROW}>
            <h3 style={HEAD}><strong>{r.k}</strong></h3>
            <p style={{ margin: '6px 0 0' }}>{r.covers}</p>
            <p style={{ margin: '4px 0 0' }}><strong>From 1&nbsp;October&nbsp;2026:</strong> {r.now}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 20 }}>Before 1&nbsp;October route (2) carried its own test: the benefit had to be provided &ldquo;in order that they may perform their role&rdquo; and be shown to be &ldquo;normal business practice&rdquo;. Cabinet Decision No.&nbsp;149 of 2026 removes that test and hands the question to the Authority, and Decision&nbsp;17 answers it. The Decision applies only to route (2) (Art.&nbsp;1). Our reading is that Article&nbsp;2 is a closed list: a benefit that fits none of the six cases does not recover through route (2). It may still recover through another route. And the block reaches only what employees use free of charge for their personal benefit &mdash; which, Article&nbsp;53(1)(c) says, includes entertainment services, defined in Article&nbsp;53(2)(a) to include accommodation, and food and drink not provided in the normal course of a meeting.</p>

      <h2 style={H3}>The six cases</h2>
      <p>Each case lists its conditions, and every one of them must be met.</p>
      <div style={{ marginTop: 8, borderTop: '1px solid var(--aa-rule)' }}>
        {CASES.map((c) => (
          <div key={c.k} style={ROW}>
            <h3 style={HEAD}><strong>{c.k}</strong>{' '}<span className="mono" style={REF}>{c.art}</span></h3>
            <ul style={{ margin: '8px 0 0', paddingLeft: 20, display: 'grid', gap: 4 }}>
              {c.c.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16, fontSize: 15, color: 'var(--aa-steel-700)' }}>Article numbers are those of FTA Decision No.&nbsp;17 of 2026. The English text is the Authority&rsquo;s unofficial translation; the Arabic governs.</p>
      <p>Two things sit outside the cases. Transport bought in as a passenger service &mdash; a contracted staff bus with its driver, a taxi &mdash; is usually exempt local passenger transport (Article&nbsp;46(4) of the Decree-Law; Article&nbsp;45 of the Executive Regulation), so there is often no input tax to recover. And a car or van for up to ten people, driver included, that is available for personal use stays blocked by Article&nbsp;53(1)(b), which Decision&nbsp;17 does not change.</p>

      <h2 style={H3}>Accommodation: the two routes that matter</h2>
      <p><strong>First, check that there is VAT to recover.</strong> A lease of a residential building is exempt where it runs for more than six months or the tenant holds an Emirates ID (Article&nbsp;46(2) of the Decree-Law; Article&nbsp;43(1) of the Executive Regulation), so the rent on a flat or villa leased for staff usually carries no input tax at all. Hotels, hotel apartments and serviced apartments are not residential buildings (Article&nbsp;37(2)), and their charges carry VAT. Whether a particular labour camp is a residential building is a question of fact under Article&nbsp;37. The input tax this section is about is on those standard-rated stays, and on standard-rated costs around the housing &mdash; furnishing, maintenance, cleaning, utilities.</p>
      <p>Housing is where the Decision and the amended Regulation meet. From 1&nbsp;October, input tax on accommodation an employer provides free to staff comes back through one of two routes:</p>
      <ul>
        <li><strong>Mandatory under a MoHRE decision or directive.</strong> Route (1) keeps benefits that labour legislation makes mandatory, but now excludes accommodation unless a decision or directive of the Ministry of Human Resources and Emiratisation makes providing it mandatory. Where one does, the input tax recovers on that route, and Decision&nbsp;17 does not apply to it.</li>
        <li><strong>Under a contract or policy, and meeting case 3</strong> &mdash; or case 4 where a new employee&rsquo;s temporary stay lasts no longer than 30 days &mdash; with every condition met.</li>
      </ul>
      <p>The condition to think hardest about is Art.&nbsp;2(3)(b). The accommodation must be &ldquo;related to the operational requirements of the work&rdquo; and must not &ldquo;form part of the employee&rsquo;s benefits or ordinary compensation arrangements&rdquo;. Yet route (2) itself requires a contract or documented policy to provide it. On our reading, the two fit together where the contract or policy records the housing as a requirement of the work &mdash; a project site, a shift pattern, a remote location, a client&rsquo;s premises &mdash; and not as an item in the pay package; housing offered as part of the package, of the kind an employee might otherwise be paid an allowance for, will struggle with Art.&nbsp;2(3)(b) however the contract is worded. And where the employee could take the allowance instead, Art.&nbsp;2(3)(a) decides it.</p>
      <p>Two more conditions narrow it. The housing must be for the employee alone, with no family and no other personal use, unless the employee is required to live permanently near the workplace so that the accommodation is their usual residence (Art.&nbsp;2(3)(d)). And it must be commensurate with the job and basic residency needs, without significant recreational or personal elements (Art.&nbsp;2(3)(e)). On our reading, staff accommodation beside a project site is the case these words describe; family housing in the city, offered as part of the package, is not.</p>
      <p>New joiners have a separate, lighter case: temporary accommodation for <strong>no longer than 30 days</strong>, commensurate with the job and basic needs (Art.&nbsp;2(4)). Keep the stay inside the 30 days. The condition is on the period of provision, and the text does not say what happens to the first 30 days of a longer stay.</p>

      <h2 style={H3}>The cash-allowance test</h2>
      <p>Three of the six cases &mdash; transport, food and drink, accommodation &mdash; fail if the employee is able to take cash instead (Art.&nbsp;2(1)(c), 2(2)(d) and 2(3)(a)). The test is about the <em>option</em>, not the choice made. On our reading, an offer letter or HR policy that says &ldquo;accommodation provided, or a housing allowance in lieu&rdquo; puts the input tax on that housing at risk for everyone the wording covers, including the employees who took the housing. It is the quickest of the tests to check, because the answer is in documents you already hold.</p>

      <h2 style={H3}>Phones, internet and parking: the policy is the evidence</h2>
      <p>The last two cases are about paperwork as much as purpose. Phones, airtime, data and home internet meet case&nbsp;5 only where a <strong>documented internal policy</strong> sets the permitted use and the consequences of misuse, and where the employer can show <strong>reasonable monitoring</strong> of use and compliance, with records where the policy was breached (Art.&nbsp;2(5)(c) and (d)). Personal use has to be incidental and insignificant, not the main purpose. Parking needs a documented reimbursement policy with an approval mechanism, and the evidence of payment kept &mdash; the Decision&rsquo;s example is a receipt showing the date, time, amount and the tax paid (Art.&nbsp;2(6)(b) and (c)).</p>
      <p>None of that is difficult. On our reading, all of it has to be in place, and working, for the period the claim covers: a policy written when the return falls due does not show how the phones were used in the months before it. The policy is also the first thing to have ready if the claim is ever questioned.</p>

      <h2 style={H3}>Food and drink: remote residence only</h2>
      <p>This is the narrowest case. It needs a place of residence that is remote, distant or isolated, no appropriate facilities for preparing food at the residence or workplace, as the case may be, and nowhere nearby to obtain it easily, a direct link to the work or residence period the job requires, and no cash alternative (Art.&nbsp;2(2)). It fits a camp at a remote site. On our reading, meals for staff in a city office &mdash; a catered lunch, a stocked pantry &mdash; do not meet the first two conditions, so they do not recover on this route.</p>

      <h2 style={H3}>On the date</h2>
      <p>The Decision took effect on 1&nbsp;October&nbsp;2026 (Art.&nbsp;3), the day the amended Article&nbsp;53 did. Neither instrument has a transitional rule for Article&nbsp;53. Where one purchase spans the date &mdash; a year&rsquo;s serviced-apartment contract paid in advance, an annual phone contract &mdash; work out which part falls under which rule (on our reading, the date of supply of each part decides it) before the return that claims it, and write the reason down.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Pull every ledger that carries input VAT on staff costs</strong> &mdash; housing, transport, meals, phones and data, parking, and anything else employees receive free &mdash; and map each line either to one of the four routes or, where employees do not use it free of charge for their personal benefit, to &lsquo;outside the block&rsquo;, with the reason.</li>
        <li><strong>For housing</strong>, establish for each group of workers whether a MoHRE decision or directive makes it mandatory. Where none does, test case 3, or case 4 where a new joiner&rsquo;s stay lasts no more than 30 days, condition by condition, and record the operational reason in the contract or policy. Check first that the housing carries VAT at all.</li>
        <li><strong>Search offer letters and HR policies for a cash alternative</strong> to transport, meals or housing. Where the option exists, that benefit cannot meet case 1, 2 or 3 on the text; a new joiner&rsquo;s stay of no more than 30 days (case 4) has no cash condition.</li>
        <li><strong>Write or update two policies</strong>: phones and internet (permitted use, consequences, monitoring) and parking reimbursement (when, and who approves). Keep the parking receipts.</li>
        <li><strong>For supplies from 1 October</strong>, stop claiming input tax on benefits that fall within the block and fit no route &mdash; a quarterly return for August to October covers both rules &mdash; and tag those ledger codes so the claim does not come back by default.</li>
      </ul>
      <p>Our {link('service-vat-filing', 'VAT return filing')} work covers the input-tax review behind each return. {ilink('vat-executive-regulation-amendments-october-2026', 'The Cabinet Decision 149 note')} has every other amendment that takes effect on 1&nbsp;October.</p>

      {artNote('Written on 28 September 2026 from the Federal Tax Authority’s published text of Decision No. 17 of 2026 on the Cases and Conditions for the Recovery of Input Tax Incurred on Employee Expenses (issued 9 September 2026, in force 1 October 2026), and Article 53 of Cabinet Decision No. 52 of 2017 as amended by Cabinet Decision No. 149 of 2026, read in the Ministry of Finance’s consolidated text of September 2026. The earlier wording of Article 53(1)(c)(2) is from the Ministry’s previous consolidated text of the Regulation. We had not seen an Authority guide or public clarification on the Decision at the date of writing. The English texts are unofficial translations; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('vat-executive-regulation-amendments-october-2026', 'Every VAT Regulation change from 1 October →')}</li>
          <li>{ilink('fta-decision-13-supplier-verification', 'Decision 13: supplier checks before you claim input VAT →')}</li>
          <li>{ilink('uae-tax-changes-october-2026', 'Every UAE tax and reporting date in October 2026 →')}</li>
          <li>{link('service-vat-filing', 'VAT return filing →')}</li>
          <li>{link('tool-vat', 'UAE VAT calculator →')}</li>
        </ul>
      </div>
    </div>
  );
}

function FreeZoneDesignatedZone2026Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  // Four tests, stacked rather than tabled: each answer is a sentence, and a
  // grid squeezes them into a strip on a phone.
  const ZONES = [
    { k: 'Corporate Tax Free Zone', law: 'Corporate Tax Law, Art. 1', what: 'A designated and defined geographic area within the UAE, specified in a decision issued by the Cabinet at the suggestion of the Minister.', check: 'Ask your free zone authority.' },
    { k: 'Corporate Tax Designated Zone', law: 'Cabinet Decision No. 100 of 2023, Art. 1', what: 'A designated zone under the VAT Law that has also been included as a Free Zone under the Corporate Tax Law. It has to be both.', check: 'Ask your free zone authority.' },
    { k: 'VAT Designated Zone', law: 'VAT Law, Art. 1; Executive Regulation, Art. 51(1)', what: 'An area listed by Cabinet decision (Cabinet Decision No. 59 of 2017, as amended) that also meets the Article 51(1) conditions: a fenced area with security measures and customs controls, internal procedures for keeping, storing and processing goods, and an operator that complies with the FTA’s procedures.', check: 'Check the FTA’s published list, then confirm with the zone authority that the specific area where you are based meets the Article 51(1) conditions.' },
    { k: 'Excise Tax Designated Zone', law: 'Excise Tax Executive Regulation, Art. 15(2)', what: 'A fenced free zone with security measures, customs supervision and an appointed Warehouse Keeper; or another area specified by the FTA that has security measures and a Warehouse Keeper.', check: 'Ask your free zone authority, or the Warehouse Keeper whether the FTA has approved the area.' },
  ];
  const ROW = { padding: '16px 0', borderBottom: '1px solid var(--aa-rule)' };
  const HEAD = { fontFamily: 'var(--aa-font-sans)', fontWeight: 'var(--aa-w-semibold)', textTransform: 'none', letterSpacing: 'normal', display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 12px', fontSize: 17, margin: 0 };
  const REF = { fontSize: 12, color: 'var(--aa-steel-700)', letterSpacing: '0.04em' };

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>In October 2026 the Federal Tax Authority published Public Clarification <strong>TAXP010</strong>, on free zones and designated zones. Its point is easy to miss: the words mean different things under <strong>Corporate Tax</strong>, <strong>VAT</strong> and <strong>Excise Tax</strong>, and a business has to check where it stands under each law separately. In particular, a VAT designated zone is <strong>not automatically</strong> a designated zone for Corporate Tax &mdash; and that difference decides whether a free-zone distributor&rsquo;s income can be taxed at 0%.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>FTA Public Clarification TAXP010 sets <strong>four separate tests</strong>: the Corporate Tax free zone, the Corporate Tax designated zone, the VAT designated zone and the Excise designated zone. One address can pass one and fail another.</li>
          <li>A Qualifying Free Zone Person&rsquo;s distribution income gets <strong>0%</strong> only where it distributes in or from a <strong>Corporate Tax designated zone</strong>, which must be both a VAT designated zone and a Corporate Tax free zone.</li>
          <li>For VAT, being on the Cabinet list is not enough: the area must meet Article&nbsp;51(1). Get all four answers confirmed in writing.</li>
        </ul>
      </div>

      <h2 style={H3}>Four tests, four answers</h2>
      <p>The clarification sets out four separate concepts. The same address can pass one test and fail another.</p>
      <div style={{ marginTop: 8, borderTop: '1px solid var(--aa-rule)' }}>
        {ZONES.map((z) => (
          <div key={z.k} style={ROW}>
            <h3 style={HEAD}><strong>{z.k}</strong>{' '}<span className="mono" style={REF}>{z.law}</span></h3>
            <p style={{ margin: '6px 0 0' }}>{z.what}</p>
            <p style={{ margin: '4px 0 0' }}><strong>How to confirm:</strong> {z.check}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16, fontSize: 15, color: 'var(--aa-steel-700)' }}>The clarification is published in English and Arabic; where the two differ, the Arabic governs.</p>

      <h2 style={H3}>Why the difference costs money: distribution</h2>
      <p>A Qualifying Free Zone Person pays Corporate Tax at 0% on its qualifying income, provided it meets the conditions in the Corporate Tax Law, Cabinet Decision No.&nbsp;100 of 2023 and Ministerial Decision No.&nbsp;229 of 2025. One of the qualifying activities in that Ministerial Decision is the &ldquo;distribution of goods or materials in or from a Designated Zone&rdquo; &mdash; and &ldquo;Designated Zone&rdquo; there means the Corporate Tax one. The clarification puts it plainly: a distributor &ldquo;may benefit from the 0% Corporate Tax rate on its Qualifying Income only where such distribution activities are carried out in or from a Corporate Tax Designated Zone&rdquo;.</p>
      <p>The activity itself has conditions too (Ministerial Decision No.&nbsp;229 of 2025, Article&nbsp;2(3)(l)). The goods entering the UAE have to be imported through the designated zone, and they have to be supplied to a customer who resells, processes or alters them for sale or resale, or to a public benefit entity.</p>
      <p>The stakes are the usual ones for a Qualifying Free Zone Person: one that fails a condition at any time in a tax period stops qualifying from the start of that period and for the following four (Article&nbsp;5(2) of the same Ministerial Decision). So a distributor working from a zone that is a Corporate Tax free zone but not a Corporate Tax designated zone is relying on the wrong test. On our reading, that is a question to settle before the next return, not after an audit.</p>

      <h2 style={H3}>VAT: the address is not enough</h2>
      <p>For VAT, appearing on the Cabinet&rsquo;s list is the start, not the end. The clarification asks a business to check the list <em>and</em> confirm with the zone authority that the Article&nbsp;51(1) conditions are met by the specific area where it is based. A designated zone is treated as outside the State only on those conditions, and the VAT treatment of goods moving in and out depends on it. {ilink('designated-zone-reclassification', 'The movement trail to keep in a designated zone →')}</p>

      <h2 style={H3}>What the clarification does not change</h2>
      <p>The FTA says the clarification states its position and &ldquo;neither amends nor seeks to amend&rdquo; the legislation, so it is effective from the date of the legislation it explains, unless it says otherwise. In practice, it is the Authority&rsquo;s reading of rules that already applied &mdash; including to past periods.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Record four answers for each entity</strong> &mdash; Corporate Tax free zone, Corporate Tax designated zone, VAT designated zone (and whether your area meets Article&nbsp;51(1)), Excise designated zone &mdash; each with written confirmation from the zone authority, or the Warehouse Keeper for excise, dated and kept with the tax file.</li>
        <li><strong>If you distribute goods as a Qualifying Free Zone Person</strong>, confirm that the place you distribute from is a Corporate Tax designated zone, that the goods are imported through it, and that your customers resell or process them. If any answer is no, model that income as non-qualifying before you file.</li>
        <li><strong>Look back</strong> at earlier tax periods where the distribution activity was treated as qualifying, because the clarification takes effect from the date of the legislation it explains.</li>
        <li><strong>For VAT</strong>, keep the movement trail for goods entering and leaving the designated zone, so the treatment can be shown and not just asserted.</li>
      </ul>
      <p>Our {link('service-corporate-tax', 'Corporate Tax')} work includes Qualifying Free Zone Person reviews; {ilink('free-zone-qualifying-income', 'the free-zone qualifying income note')} sets out the wider tests.</p>

      {artNote('Written on 12 October 2026 from the Federal Tax Authority’s published text of Public Clarification TAXP010, Free Zones and Designated Zones for Tax Purposes (October 2026), and the provisions it cites: Article 1 of Federal Decree-Law No. 47 of 2022; Article 1 of Cabinet Decision No. 100 of 2023; Articles 2(1)(l), 2(3)(l) and 5(2) of Ministerial Decision No. 229 of 2025; Article 1 of Federal Decree-Law No. 8 of 2017 and Article 51(1) of its Executive Regulation; Cabinet Decision No. 59 of 2017; and Article 15(2) of the Excise Tax Executive Regulation. Where the English and Arabic texts differ, the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('free-zone-qualifying-income', 'Free-zone qualifying income: the tests →')}</li>
          <li>{ilink('designated-zone-reclassification', 'Designated zones and VAT: the movement trail →')}</li>
          <li>{ilink('uae-corporate-tax-guide-sme', 'The Corporate Tax guide for SMEs →')}</li>
          <li>{link('service-corporate-tax', 'UAE Corporate Tax →')}</li>
        </ul>
      </div>
    </div>
  );
}

function OctoberChangesBody({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );

  // The dates from July 2026 to January 2027 on one axis. Defined inside the body so it ships in
  // this article's chunk, not the shared bundle. Six markers on a span of
  // 30 Jul 2026 -> 1 Jan 2027 (155 days; ~3.87px/day over 600px). Two pairs
  // sit within days of each other — 30 Sep / 1 Oct and 28 Oct / 30 Oct — so
  // labels alternate above and below the axis and are anchored away from
  // each other — each hugs its own marker on the side facing open space.
  const DATE = { fontSize: 12, fontWeight: 700, fill: '#1A1A2E', fontFamily: 'var(--aa-font-mono, monospace)', letterSpacing: '0.04em' };
  const CAP = { fontSize: 10.5, fill: '#525358', fontFamily: 'inherit' };
  const Mark = ({ x, big }) => big
    ? <g><circle cx={x} cy="120" r="9.5" fill="#00B0F0" stroke="#125A79" strokeWidth="2.5" /><circle cx={x} cy="120" r="3.5" fill="#fff" /></g>
    : <g><circle cx={x} cy="120" r="7.5" fill="#fff" stroke="#176E93" strokeWidth="2.5" /><circle cx={x} cy="120" r="3" fill="#00B0F0" /></g>;
  const OctoberTimeline = () => (
    <figure className="aa-figwide" style={{ margin: '36px 0 40px' }}>
      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox="0 0 720 232"
          role="img"
          aria-label="Timeline of UAE tax and reporting dates from July 2026 to January 2027. 30 July 2026: FTA Decision 4 on keeping accounting records takes effect. 30 September 2026: Corporate Tax return and payment due for businesses with a 31 December 2025 year-end. 1 October 2026: FTA Decision 13 supplier verification rules take effect, Cabinet Decision 149 of 2026 amending the VAT Executive Regulation comes into force, and FTA Decision 17 on input VAT on staff benefits takes effect. 28 October 2026: VAT return due for quarterly filers whose period ended 30 September. 30 October 2026: deadline to appoint an Accredited Service Provider for e-invoicing Phase 1, businesses with revenue of AED 50 million or more. 1 January 2027: e-invoicing goes live for Phase 1."
          style={{ display: 'block', width: '100%', minWidth: 600, height: 'auto' }}
        >
          <line x1="60" y1="120" x2="660" y2="120" stroke="#1A1A2E" strokeWidth="2.5" />
          <path d="M 300 44 V 110 M 408 44 V 110" stroke="#C7C8CA" strokeWidth="1" strokeDasharray="4 5" />

          {/* above the axis: 30 Sep, 28 Oct */}
          <text x="296" y="30" textAnchor="end" style={DATE}>30 SEP 2026</text>
          <text x="296" y="46" textAnchor="end" style={CAP}><tspan x="296">CT return + payment,</tspan><tspan x="296" dy="13">31 Dec 2025 year-ends</tspan></text>
          <text x="412" y="30" textAnchor="start" style={DATE}>28 OCT 2026</text>
          <text x="412" y="46" textAnchor="start" style={CAP}><tspan x="412">VAT return, quarter</tspan><tspan x="412" dy="13">ending 30 September</tspan></text>

          <Mark x={60} /><Mark x={300} /><Mark x={304} big /><Mark x={408} /><Mark x={416} big /><Mark x={660} />

          {/* below the axis: 30 Jul, 1 Oct, 30 Oct, 1 Jan */}
          <text x="52" y="158" style={DATE}>30 JUL 2026</text>
          <text x="52" y="176" style={CAP}><tspan x="52">Decision 4 in force:</tspan><tspan x="52" dy="13">how records are kept</tspan></text>
          <text x="308" y="158" textAnchor="end" style={{ ...DATE, fill: '#125A79' }}>1 OCT 2026</text>
          <text x="308" y="176" textAnchor="end" style={CAP}><tspan x="308">Decisions 13 and 17;</tspan><tspan x="308" dy="13">VAT Regulation amended</tspan></text>
          <text x="420" y="158" textAnchor="start" style={{ ...DATE, fill: '#125A79' }}>30 OCT 2026</text>
          <text x="420" y="176" textAnchor="start" style={CAP}><tspan x="420">Appoint an ASP,</tspan><tspan x="420" dy="13">revenue AED 50M+</tspan></text>
          <text x="668" y="158" textAnchor="end" style={DATE}>1 JAN 2027</text>
          <text x="668" y="176" textAnchor="end" style={CAP}><tspan x="668">E-invoicing live,</tspan><tspan x="668" dy="13">Phase 1</tspan></text>
        </svg>
      </div>
      <figcaption className="mono" style={{ fontSize: 11, color: 'var(--aa-steel)', marginTop: 10, letterSpacing: '0.06em' }}>
        THE DATE STACK, JULY 2026 TO JANUARY 2027 — THREE FTA DECISIONS, ONE CABINET DECISION, ONE E-INVOICING DEADLINE, AND THE ROUTINE DATES AROUND THEM
      </figcaption>
    </figure>
  );

  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Four things change for UAE businesses before the end of October 2026, and they arrive within a month of each other. From <strong>1&nbsp;October&nbsp;2026</strong>, FTA Decision&nbsp;13 sets the checks to run on suppliers before input VAT is deducted &mdash; and, from the same day, the VAT Executive Regulation is amended: input VAT is lost on purchases paid in cash above a threshold the Minister is to set, and staff accommodation leaves the exception for mandatory staff benefits unless a MoHRE decision or directive requires it, while FTA Decision&nbsp;17 sets the six cases, accommodation among them, in which staff benefits provided under a contract or policy keep their input VAT. By <strong>30&nbsp;October</strong>, larger businesses must have appointed an e-invoicing service provider. And a new standard for how accounting records are kept has already applied since <strong>30&nbsp;July</strong>. Around them sit the routine Corporate Tax and VAT dates that fall in the same weeks, and a one-off catch-up deadline for companies owned by a government entity. This page puts all of it on one line, in order, with a link to the detail on each.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>Update, 21 December 2026 &middot; what has happened since</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>30 October has passed.</strong> A Phase&nbsp;1 business that has not appointed an e-invoicing provider should do so now: under Cabinet Decision No.&nbsp;173 of 2026, which replaced Cabinet Decision No.&nbsp;106 of 2025, the penalty runs for each month it continues. Go-live is still 1&nbsp;January&nbsp;2027. {link('einv-deadline', 'What now →')}</li>
          <li><strong>The cash threshold is set.</strong> Ministerial Decision No.&nbsp;256 of 2026: AED&nbsp;100,000 a supply, and AED&nbsp;1,000,000 for all cash-paid supplies in twelve consecutive months, for supplies dated on or after 1&nbsp;January&nbsp;2027. {ilink('cash-payments-input-vat-2027', 'The detail →')}</li>
          <li><strong>The 31 October exemption catch-up has closed.</strong> The two 31&nbsp;December catch-ups in FTA Decision&nbsp;15 remain.</li>
        </ul>
      </div>

      <OctoberTimeline />

      <h2 style={H3}>The dates, in order</h2>
      <div style={{ overflowX: 'auto', marginTop: 8 }}>
        <table className="aa-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th scope="col" className="aa-num" style={{ whiteSpace: 'nowrap' }}>Date</th>
              <th scope="col">What</th>
              <th scope="col">Who</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>30 Jul 2026</strong></td>
              <td>FTA Decision No.&nbsp;4 of 2026 takes effect &mdash; rules for keeping accounting records as scans and copies. <em>Already in force.</em></td>
              <td>Every person keeping records for tax</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>30 Sep 2026</strong></td>
              <td>Corporate Tax return and payment due, nine months after year-end</td>
              <td>Businesses with a 31&nbsp;December&nbsp;2025 year-end</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>1 Oct 2026</strong></td>
              <td>FTA Decision No.&nbsp;13 of 2026 takes effect &mdash; supplier and supply verification before deducting input VAT</td>
              <td>Every VAT-registered business that deducts input tax</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>1 Oct 2026</strong></td>
              <td>Cabinet Decision No.&nbsp;149 of 2026 takes effect &mdash; VAT Executive Regulation amended: no input VAT on cash-paid purchases above a threshold the Minister is to set, staff accommodation out of the mandatory-benefits exception unless MoHRE requires it, composite supplies, medical products, the Capital Assets Scheme. The new apportionment ratio waits for the first tax year after 1&nbsp;October&nbsp;2027</td>
              <td>Every VAT registrant; employers housing staff; partially exempt businesses from 2028</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>1 Oct 2026</strong></td>
              <td>FTA Decision No.&nbsp;17 of 2026 takes effect &mdash; the six cases, each with conditions, in which input VAT on staff benefits provided under a contract or documented policy stays recoverable</td>
              <td>Employers providing staff transport, housing, meals, phones or parking</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>28 Oct 2026</strong></td>
              <td>VAT return and payment due for the quarter ending 30&nbsp;September</td>
              <td>Quarterly filers on a Jul&ndash;Sep period</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>30 Oct 2026</strong></td>
              <td>Deadline to appoint an Accredited Service Provider for e-invoicing, Phase&nbsp;1</td>
              <td>Revenue of AED&nbsp;50&nbsp;million or more</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>31 Oct 2026</strong></td>
              <td>Last day to apply for Corporate Tax exemption for any tax period that ended before 1&nbsp;January&nbsp;2026 &mdash; the catch-up in FTA Decision No.&nbsp;15 of 2026</td>
              <td>UAE companies wholly owned and controlled by a government entity or government controlled entity</td>
            </tr>
            <tr>
              <td className="aa-num" style={{ whiteSpace: 'nowrap' }}><strong>1 Jan 2027</strong></td>
              <td>E-invoicing goes live, Phase&nbsp;1</td>
              <td>Revenue of AED&nbsp;50&nbsp;million or more</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 20 }}>Businesses under AED&nbsp;50&nbsp;million follow in 2027: an ASP by 31&nbsp;March and go-live on 1&nbsp;July. Government entities appoint by 31&nbsp;March and go live on 1&nbsp;October&nbsp;2027. The phase table is in {ilink('uae-e-invoicing-deadlines-phases', 'our e-invoicing deadlines note')}.</p>

      <h2 style={H3}>1 October &mdash; supplier checks before input VAT</h2>
      <p>FTA Decision No.&nbsp;13 of 2026 gives content to Article&nbsp;54&nbsp;bis of the VAT Law. It does not make input VAT conditional on checking your suppliers; both limbs of that article require tax evasion somewhere in the chain of supplies. What it does is define what &ldquo;should have known&rdquo; means &mdash; so where evasion is later found and the checks were not done, the defence that you had no way of knowing is gone.</p>
      <p>Three numbers decide how much of it applies to a purchase. A supply under <strong>AED&nbsp;10,000</strong> can be disregarded entirely &mdash; unless your rolling 12-month spend with that supplier exceeds <strong>AED&nbsp;100,000</strong>, which switches the exception off. Above <strong>AED&nbsp;375,000</strong> with one supplier, a UAE bank confirmation and a documented reputation review are added. The look-back windows run 12&nbsp;months, so on 1&nbsp;October they already reach to October&nbsp;2025.</p>
      <p>One obligation does not depend on any open question: Article&nbsp;5(4) requires a documented policy naming who implements, reviews and supervises the checks. It has had to exist since 1&nbsp;October. {ilink('fta-decision-13-supplier-verification', 'The full note, with a calculator that checks one supplier in seconds →')}</p>

      <h2 style={H3}>1 October &mdash; the VAT Executive Regulation is amended</h2>
      <p>Cabinet Decision No.&nbsp;149 of 2026, issued on 1&nbsp;September, amends twelve points in the Executive Regulation from the same day Decision&nbsp;13 started. Two reach almost every business. New Article&nbsp;54(3) bars input tax on any supply above an amount the Minister of Finance is to set where the consideration is paid <em>or intended to be paid</em> in cash &mdash; the threshold decision had not been published when this was updated. And Article&nbsp;53 now takes <strong>employee accommodation</strong> out of the exception that keeps input tax on mandatory staff benefits recoverable, unless a MoHRE decision or directive makes the housing mandatory. The rest: a bar on splitting a single composite supply into parts, zero-rating for &ldquo;medical products&rdquo; as a Cabinet decision specifies, a Capital Asset defined by the asset&rsquo;s cost rather than a single item of expenditure, and three smaller wording changes.</p>
      <p>The largest change is the one that waits. From the first tax year commencing after 1&nbsp;October&nbsp;2027 &mdash; 1&nbsp;January&nbsp;2028 for a monthly filer &mdash; the standard partial-exemption ratio runs on the value of supplies instead of on input tax. {ilink('vat-executive-regulation-amendments-october-2026', 'Every amendment, article by article, with a worked example of the 2027 switch →')}</p>

      <h2 style={H3}>1 October &mdash; which staff benefits keep their input VAT</h2>
      <p>The amended Article&nbsp;53 keeps input tax on benefits provided under a contract or documented policy recoverable only in the cases the Authority specifies. FTA Decision No.&nbsp;17 of 2026, issued on 9&nbsp;September, specifies them: transport, food and drink for staff living in remote areas, accommodation, up to 30 days&rsquo; housing for new employees, phones and home internet, and parking &mdash; each with conditions that must all be met. For accommodation other than a new joiner&rsquo;s stay of up to 30 days, the conditions include that it is related to the operational requirements of the work rather than part of the employee&rsquo;s benefits or ordinary compensation, and that the employee cannot take a cash allowance instead. {ilink('fta-decision-17-employee-benefits-input-vat', 'The six cases, condition by condition →')}</p>

      <h2 style={H3}>Already in force &mdash; how records have to be kept</h2>
      <p>FTA Decision No.&nbsp;4 of 2026 has applied since 30&nbsp;July. If your accounting records exist as scans, photographs or electronic copies, they have to pass three gates: <strong>identical</strong> to the original, every page in order, with partial scanning expressly not accepted; <strong>legible</strong>, including ink and paper that will not fade over the retention period; and <strong>accessible</strong> to the Authority on request, including the system they sit in and any passwords or encryption keys.</p>
      <p>A third party may hold the records, but the taxable person remains legally responsible for them. This is not a deadline to prepare for &mdash; it applies to the records you hold today. {ilink('fta-decision-4-accounting-records', 'The full note →')}</p>

      <h2 style={H3}>30 October &mdash; appoint an e-invoicing provider</h2>
      <p>Phase&nbsp;1 of UAE e-invoicing covers businesses with revenue of AED&nbsp;50&nbsp;million or more. The deadline to appoint an Accredited Service Provider is <strong>30&nbsp;October&nbsp;2026</strong>, and structured e-invoicing goes live for that phase on <strong>1&nbsp;January&nbsp;2027</strong>. The provider validates invoice structure against the FTA&rsquo;s data dictionary; it does not verify who your supplier is, which is why this and Decision&nbsp;13 are separate obligations rather than one. {link('einv-deadline', 'Who must act by 30 October →')} &nbsp;·&nbsp; {ilink('choosing-accredited-service-provider-asp', 'Choosing a provider →')} &nbsp;·&nbsp; {ilink('prepare-erp-for-uae-e-invoicing', 'Getting your ERP ready →')}</p>

      <h2 style={H3}>31 October &mdash; exemption catch-up for government-owned companies</h2>
      <p>FTA Decision No.&nbsp;15 of 2026, in force from 15&nbsp;September, replaces the 2023 procedure for applying for Corporate Tax exemption and lengthens the window to 90 business days after the tax period ends. It also reopens periods already past. A UAE company wholly owned and controlled by a government entity or a government controlled entity may apply for exemption for <strong>any tax period that ended before 1&nbsp;January&nbsp;2026</strong>, provided it met the conditions in that period &mdash; by <strong>31&nbsp;October&nbsp;2026</strong>. Two further catch-ups, for foreign companies owned by exempt owners and for qualifying limited partnerships, run to 31&nbsp;December. {ilink('fta-decision-15-corporate-tax-exemption', 'The Decision, side by side with the 2023 rules →')}</p>

      <h2 style={H3}>The routine dates that fall in the same weeks</h2>
      <ul>
        <li><strong>Corporate Tax: nine months after year-end.</strong> A 31&nbsp;December&nbsp;2025 year-end files and pays by 30&nbsp;September&nbsp;2026 &mdash; the day before Decision&nbsp;13 started. Small Business Relief, where it applies, is still elected on that return, and it now runs to periods ending 31&nbsp;December&nbsp;2029. {ilink('small-business-relief-evidence-test', 'What you have to be able to prove →')}</li>
        <li><strong>VAT: 28 days after the period ends.</strong> A quarter ending 30&nbsp;September is due on 28&nbsp;October. Monthly filers have the same 28-day rule each month.</li>
        <li><strong>Retention.</strong> Five years under the Tax Procedures rules, plus four in a dispute or audit. For Corporate Tax it is seven; the law doesn&rsquo;t say clearly that the four are added to the seven, so keep eleven in that case to be safe. VAT records about real estate need 15. The five are also extended, since Cabinet Decision No.&nbsp;17 of 2026, by a further two years where a refund application made in time is still undecided. Decision&nbsp;4 governs the form those records take for all of it.</li>
      </ul>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Run a rolling 12-month purchase report by supplier</strong> and sort it at AED&nbsp;100,000 and AED&nbsp;375,000. The data is historic, so this can be done today.</li>
        <li><strong>Write the Article&nbsp;5(4) policy</strong> and name the three roles. It is the one Decision&nbsp;13 item that does not wait on anything.</li>
        <li><strong>Decide your cash position and tag cash-settled purchase invoices</strong> in the ledger, so that the claim above the Minister&rsquo;s threshold is excluded rather than corrected later.</li>
        <li><strong>List every staff benefit you recover VAT on</strong> &mdash; housing, transport, meals, phones, parking &mdash; and test each against FTA Decision&nbsp;17&rsquo;s six cases. For housing, first establish whether a MoHRE decision or directive makes it mandatory: that route keeps the recovery without Decision&nbsp;17&rsquo;s conditions.</li>
        <li><strong>Spot-check your scans</strong> against Decision&nbsp;4: full documents, every page, readable, and someone who knows the passwords.</li>
        <li><strong>If you are over AED&nbsp;50&nbsp;million</strong>, the ASP appointment is a procurement decision with a fixed deadline: 30&nbsp;October.</li>
        <li><strong>If your company is wholly owned by a government entity</strong> and has not been granted exemption for a period that ended before 1&nbsp;January&nbsp;2026, test the conditions for each such period and apply by 31&nbsp;October.</li>
        <li><strong>Confirm your CT filing date</strong> from your own year-end rather than the calendar, and your VAT period from your registration.</li>
      </ul>

      {artNote('Written on 6 September 2026 from the FTA’s published texts of Decision No. 13 of 2026 and Decision No. 4 of 2026, the consolidated VAT Law published by the Ministry of Finance, Federal Decree-Law No. 47 of 2022 on Corporate Tax, Federal Decree-Law No. 28 of 2022 on Tax Procedures and its Executive Regulation, and the Ministry of Finance e-invoicing timeline. Updated 11 September 2026 to add Cabinet Decision No. 149 of 2026, read in the Ministry of Finance’s consolidated text of the VAT Executive Regulation, and on 24 September 2026 to add FTA Decision No. 15 of 2026, read in the Authority’s published text. Updated on 28 September 2026 to add FTA Decision No. 17 of 2026, read in the Authority’s published text, and to confirm the two-year retention period for undecided refund applications against Article 3(2)(e) of Cabinet Decision No. 74 of 2023 as amended by Cabinet Decision No. 17 of 2026, in the Ministry of Finance’s consolidated text as published on the Authority’s website. Updated on 29 December 2026 to add the 15 years for real estate records (VAT Executive Regulation, Article 71(2)) and to correct how the four extra years apply. Dates will be kept current on this page as guidance is published. The English texts are unofficial translations; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('fta-decision-13-supplier-verification', 'Supplier checks before you claim input VAT →')}</li>
          <li>{ilink('fta-decision-17-employee-benefits-input-vat', 'Staff benefits and input VAT: the six cases →')}</li>
          <li>{ilink('fta-decision-4-accounting-records', 'How scanned records must be kept →')}</li>
          <li>{ilink('uae-e-invoicing-deadlines-phases', 'E-invoicing: every deadline by phase →')}</li>
          <li>{link('service-vat', 'UAE VAT compliance and filing →')}</li>
          <li>{link('service-ct-filing', 'Corporate Tax return filing →')}</li>
        </ul>
      </div>
    </div>
  );
}

// ---- Ministerial Decision 256 of 2026: the cash threshold for input VAT ----
function CashThresholdInputVat2027Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Ministerial Decision No.&nbsp;256 of 2026, issued on 25&nbsp;November and announced by the Ministry of Finance on 9&nbsp;December, puts a figure on the cash rule that has sat in the VAT Executive Regulation since 1&nbsp;October. Input VAT is not recoverable on a supply paid, or intended to be paid, in cash above <strong>AED&nbsp;100,000</strong>, and the Decision adds a second threshold of <strong>AED&nbsp;1,000,000</strong> for all such supplies over twelve consecutive months. It applies to supplies with a date of supply on or after <strong>1&nbsp;January&nbsp;2027</strong>.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short &middot; applies from 1 January 2027</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>AED&nbsp;100,000 for each supply</strong> paid, or intended to be paid, in cash (Art.&nbsp;3(1)).</li>
          <li><strong>AED&nbsp;1,000,000 for all such supplies</strong> during twelve consecutive months, without prejudice to the first figure (Art.&nbsp;3(2)).</li>
          <li><strong>Cash is wider than notes and coins:</strong> it includes any means that does not let the transfer be verified through a licensed financial institution (Art.&nbsp;4(1)).</li>
          <li><strong>No splitting.</strong> Dividing the consideration or the supply, issuing several invoices or making several payments to keep under the threshold is not permitted (Art.&nbsp;4(2)).</li>
          <li><strong>Keep the evidence</strong> of how each supply was paid: the Authority can ask for it (Art.&nbsp;4(3)).</li>
        </ul>
      </div>

      <h2 style={H3}>Where the rule comes from</h2>
      <p>Cabinet Decision No.&nbsp;149 of 2026 added a Clause&nbsp;3 to Article&nbsp;54 of the VAT Executive Regulation from 1&nbsp;October&nbsp;2026: input tax may not be recovered on any supply whose value exceeds the amount set in a decision of the Minister, where the consideration is paid or intended to be paid in cash, in accordance with the controls in that decision. Until now the amount was missing. This Decision supplies it, and the controls. {ilink('vat-executive-regulation-amendments-october-2026', 'Every amendment in Cabinet Decision 149 →')}</p>

      <h2 style={H3}>Two thresholds</h2>
      <p>Article&nbsp;3 sets the per-supply figure at AED&nbsp;100,000 and then, &ldquo;without prejudice to Clause&nbsp;1&rdquo;, a figure of AED&nbsp;1,000,000 &ldquo;for all Supplies for which the Consideration is paid, or intended to be paid, in cash during (12) twelve consecutive months&rdquo;. The Decision does not say whether the twelve-month figure is counted supplier by supplier or across everything a business buys, and it does not say which supplies in the period lose recovery once the total is passed. Read literally, it covers all such supplies. Until the Federal Tax Authority publishes guidance, the prudent course is to track cash-paid purchases on a rolling twelve-month total as well as invoice by invoice.</p>

      <h2 style={H3}>What counts as cash</h2>
      <p>Article&nbsp;4(1) defines a cash payment by what can be traced, not by what changes hands: banknotes, coins, &ldquo;or any other means that does not enable verification of the transfer of Consideration through a licensed financial institution&rdquo;. A bank transfer or a card payment settled through a licensed bank can be verified in that sense. A settlement through a channel no licensed institution records may not be, whatever it is called.</p>

      <h2 style={H3}>Intended to be paid</h2>
      <p>The rule reaches consideration &ldquo;intended to be paid&rdquo; in cash, so the question is asked when the input tax is claimed, not when the money moves: an invoice you plan to settle in cash is caught before it is paid. It also sits alongside {ilink('fta-decision-13-supplier-verification', 'FTA Decision 13')}, whose payment condition already asks for a documented commercial reason for any cash payment, for the payment to be easily verifiable, and for it to fall within the thresholds in the tax legislation. Those thresholds now exist.</p>

      <h2 style={H3}>What to do before 1 January</h2>
      <ul>
        <li><strong>Find the suppliers you pay in cash</strong>, and the amounts over the last twelve months.</li>
        <li><strong>Move regular cash payments above AED&nbsp;100,000 to bank transfer</strong>, or decide in writing that the input tax on them will not be claimed.</li>
        <li><strong>Flag cash-paid purchase invoices in the ledger</strong>, so the claim is excluded by default and the twelve-month total can be run at each return.</li>
        <li><strong>Keep the payment evidence with the invoice</strong> &mdash; the bank reference, or the reason the payment was made in cash.</li>
      </ul>
      <p>Our {link('service-vat', 'VAT compliance and filing')} work includes the input-tax review that goes with each return.</p>

      {artNote('Written on 21 December 2026 from the Ministry of Finance’s published English text of Ministerial Decision No. 256 of 2026 (issued 25 November 2026, applying to supplies with a date of supply on or after 1 January 2027), Article 54(3) of Cabinet Decision No. 52 of 2017 as added by Cabinet Decision No. 149 of 2026, and FTA Decision No. 13 of 2026. The FTA had issued no guidance on the Decision at that date. The English text is an unofficial translation; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('vat-executive-regulation-amendments-october-2026', 'The VAT Executive Regulation changes, article by article →')}</li>
          <li>{ilink('fta-decision-13-supplier-verification', 'Supplier checks before you claim input VAT →')}</li>
          <li>{ilink('fta-decision-17-employee-benefits-input-vat', 'Staff benefits and input VAT: the six cases →')}</li>
          <li>{link('service-vat', 'UAE VAT compliance and filing →')}</li>
        </ul>
      </div>
    </div>
  );
}

function EInvoiceExclusionsMD269Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Ministerial Decision No.&nbsp;269 of 2026, issued on 10&nbsp;December and announced by the Ministry of Finance on 21&nbsp;December, replaces the list of transactions excluded from the e-invoicing system in Article&nbsp;4(1) of Ministerial Decision No.&nbsp;243 of 2025. Three cases are added to the list. The Ministry calls two of them newly excluded: <strong>a board member&rsquo;s duties</strong>, and <strong>low-value imports cleared through a VAT-registered import agent</strong> until 30&nbsp;June&nbsp;2027. The third, <strong>business transactions of an individual who is not a Taxable Person</strong>, it says the Decision now addresses explicitly. The Decision takes effect on the date it is published in the Official Gazette.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short &middot; in force on publication in the Official Gazette</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>Board members:</strong> duties a board member performs for that board or any of its sub-committees are excluded (Art.&nbsp;4(1)(g)).</li>
          <li><strong>Individuals:</strong> business transactions carried out by a natural person who is not a Taxable Person are excluded (Art.&nbsp;4(1)(h)).</li>
          <li><strong>Low-value imports:</strong> imports through an import agent are excluded, with the agent&rsquo;s own charges to the importer, where the customs value is AED&nbsp;1,000 or less, customs clearance is done by a VAT-registered agent, and the goods clear customs by 30&nbsp;June&nbsp;2027 (Art.&nbsp;4(1)(i)).</li>
          <li><strong>Two time limits</strong> stay in the list: air cargo for 24 months from the system&rsquo;s start, and transactions between members of one tax group for 24 months from 1&nbsp;January&nbsp;2027.</li>
        </ul>
      </div>

      <h2 style={H3}>The list as it now reads</h2>
      <p>Article&nbsp;2 of the Decision replaces Clause&nbsp;1 of Article&nbsp;4 in full. Items (a) to (f) carry over, with minor wording changes (mainly in (e), which now covers exempt financial services &ldquo;including&rdquo; those zero-rated under Article&nbsp;42), from the list Ministerial Decision No.&nbsp;197 of 2026 put in place on 1&nbsp;October&nbsp;2026; (g) to (i) are added, and the Minister&rsquo;s power to name others moves to (j). Excluded transactions are now:</p>
      <ul>
        <li>(a) transactions by government entities in a sovereign capacity that are not in competition with the private sector, as the VAT Law defines them;</li>
        <li>(b) international passenger transport by an airline where an electronic ticket is issued, and (c) services the airline provides directly to those passengers that are ancillary to it, where an Electronic Miscellaneous Document is issued;</li>
        <li>(d) international transport of goods by an airline where an airway bill is issued, for 24 months from the date the e-invoicing system becomes effective;</li>
        <li>(e) financial services that are exempt from VAT, including those zero-rated under Article&nbsp;42 of the VAT Executive Regulation;</li>
        <li>(f) transactions between members of the same tax group, for 24 months from 1&nbsp;January&nbsp;2027;</li>
        <li>(g) duties performed by a board member for that board or any of its sub-committees;</li>
        <li>(h) business transactions carried out by a natural person who is not a Taxable Person;</li>
        <li>(i) imports through an import agent under Article&nbsp;50 of the VAT Executive Regulation, on the conditions below;</li>
        <li>(j) any other business transaction the Minister determines.</li>
      </ul>

      <h2 style={H3}>Board members</h2>
      <p>Article&nbsp;1 adds a definition: a Board Member is &ldquo;a natural person who is a member of the board of directors of any Government Entity or private sector establishment&rdquo;. The exclusion covers the duties that person performs for that board or a sub-committee of it. It does not reach a corporate director, and it does not reach other work the same person does for the company, such as consulting, which falls to be judged on its own facts.</p>

      <h2 style={H3}>Individuals who are not Taxable Persons</h2>
      <p>Ministerial Decision 243 defines a Taxable Person as a person &ldquo;registered or obligated to be registered for Tax purposes under the VAT Law&rdquo;, a definition added by Ministerial Decision No.&nbsp;197 of 2026. Business transactions carried out by an individual who is neither are now excluded in terms. The Ministry describes this as addressing the case explicitly. An individual who is registered for VAT, or should be, is not covered.</p>

      <h2 style={H3}>Imports through an import agent</h2>
      <p>The exclusion covers the import of goods through an Import Agent under Article&nbsp;50 of the Executive Regulation, and the amounts and fees the agent charges the importer for related services, only where all three conditions are met:</p>
      <ul>
        <li>the customs value of the imported goods does not exceed <strong>AED&nbsp;1,000</strong>;</li>
        <li>customs clearance is carried out by an agent <strong>registered for VAT</strong>;</li>
        <li>the goods are customs-cleared <strong>no later than 30&nbsp;June&nbsp;2027</strong>.</li>
      </ul>
      <p>It is a transitional measure for low-value shipments: goods cleared after 30&nbsp;June&nbsp;2027 are outside it.</p>

      <h2 style={H3}>Excluded is not barred</h2>
      <p>Article&nbsp;4(3) of Ministerial Decision 243, as set by Ministerial Decision No.&nbsp;197 and left untouched by this Decision, still applies: a person may choose to issue, transmit, exchange and report electronic invoices and credit notes for excluded transactions. If it does, the e-invoicing obligations apply &ldquo;mandatorily&rdquo;, though not the decisions on violations and administrative penalties. Sending excluded transactions through the system is therefore a choice that brings the obligations with it.</p>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>Flag these transaction types in your ERP and agree the treatment with your ASP</strong>: board fees, purchases from individuals who are not Taxable Persons, and qualifying import-agent charges.</li>
        <li><strong>Keep the evidence</strong> behind each excluded transaction: the board resolution or appointment, the individual&rsquo;s confirmation that they are neither registered nor required to register for VAT, the customs declaration value.</li>
        <li><strong>Diary the end dates:</strong> 30&nbsp;June&nbsp;2027 for the import-agent exclusion, and 24 months from 1&nbsp;January&nbsp;2027 for tax-group transactions.</li>
        <li><strong>Check the Official Gazette date</strong> before relying on the new cases: the Decision applies from publication.</li>
      </ul>
      <p>Our {link('e-invoicing', 'e-invoicing readiness')} work maps each of your transaction types to the right treatment before go-live. {ilink('uae-e-invoicing-explained', 'The full e-invoicing guide →')}</p>

      {artNote('Written from the Ministry of Finance’s published English text of Ministerial Decision No. 269 of 2026 amending Ministerial Decision No. 243 of 2025 on the Electronic Invoicing System, the Ministry’s announcement of 21 December 2026, its consolidated text of Ministerial Decision No. 243 of 2025 and its amendments (December 2026), which gives the issue date as 10 December 2026, and Ministerial Decision No. 197 of 2026, which set the previous list from 1 October 2026. The Decision comes into effect on the date of its publication in the Official Gazette; that date had not been published when this note was written. The English text is an unofficial translation; the Arabic governs. General information on published law, not advice on your own position.')}

      <EInvoiceCTA onNav={onNav} />
      <EInvoiceGuideLinks onNav={onNav} current="md-269-e-invoicing-exclusions" />
    </div>
  );
}

function TaxProceduresAmendments2026Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>Federal Decree-Law No.&nbsp;15 of 2026, issued on 2&nbsp;October, amends the Tax Procedures Law that governs every VAT, Excise and Corporate Tax return. The Ministry of Finance announced it on 11&nbsp;December, the day a consolidated text of the law appeared on the Federal Tax Authority&rsquo;s website. For businesses five changes matter most: <strong>substance over form in audits</strong>, a <strong>limit on voluntary disclosures</strong> after an assessment, a <strong>six-month window</strong> to correct an estimated assessment, <strong>late evidence</strong> at reconsideration, and the power to <strong>hold back a refund</strong> while transactions are verified.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short &middot; Federal Decree-Law No. 15 of 2026</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>Substance over form:</strong> an auditor may apply a tax treatment despite missing or defective documents, if other evidence shows its conditions are met (Art.&nbsp;17(2)).</li>
          <li><strong>Voluntary disclosures</strong> can no longer reduce tax fixed by an FTA assessment on the same return (Art.&nbsp;10(3)).</li>
          <li><strong>Estimated assessments</strong> must be amended for new information or documents that surface within six months of issue (Art.&nbsp;23(2)(a)).</li>
          <li><strong>Reconsideration</strong> can take documents not produced at audit, where reasonable grounds prevented it (Art.&nbsp;29(5)).</li>
          <li><strong>Refunds</strong> may be held until verification is complete where there are serious grounds (Art.&nbsp;39(2)(d)).</li>
          <li><strong>Penalties under appeal</strong> before the court can be settled: instalments, waiver or refund (Art.&nbsp;50(3)).</li>
        </ul>
      </div>

      <h2 style={H3}>When it applies</h2>
      <p>The consolidated text lists the Decree-Law as issued on 2&nbsp;October&nbsp;2026 and effective on 10&nbsp;November&nbsp;2026. The Ministry&rsquo;s announcement of 11&nbsp;December gave 15&nbsp;November. Either way the changes were in force before they were announced. The published text does not say how they treat audits, assessments or refund claims already under way, so a case in progress needs its own look.</p>

      <h2 style={H3}>Substance over form in audits</h2>
      <p>Article&nbsp;17, as amended, provides that if the auditor finds, during the tax audit, that &ldquo;the substantive conditions required for applying a specific tax treatment have been met&rdquo;, the auditor &ldquo;may apply such treatment despite a defect in or an absence of the relevant documents or supporting evidences&rdquo;, provided the auditor is satisfied on other evidence, under the FTA&rsquo;s internal procedures. In an audit, then, a missing or defective document need not by itself defeat a treatment whose substantive conditions are met. Three limits: it applies during a tax audit; the law does not say which conditions are substantive and which are documentary; and the word is &ldquo;may&rdquo;, so it is the auditor&rsquo;s judgement, not a right, and the other evidence still has to exist.</p>

      <h2 style={H3}>Voluntary disclosures after an assessment</h2>
      <p>Article&nbsp;10(3) still lets a Taxable Person disclose an error that made the tax too high, but now only where the disclosure &ldquo;does not result in a reduction of the Payable Tax determined under any Tax Assessment issued by the Authority in respect of the same Tax Return&rdquo;. Once the FTA has assessed a return, a later voluntary disclosure cannot be used to bring that figure down. The clause is &ldquo;without prejudice to&rdquo; Article&nbsp;28, and the Ministry points to the routes that remain: a Tax Assessment Review request under Article&nbsp;28, due within 40 business days of being notified of the assessment, or a request for reconsideration under Article&nbsp;29.</p>

      <h2 style={H3}>Estimated assessments: six months</h2>
      <p>Where the FTA cannot establish the actual tax, it can issue an estimated assessment. Article&nbsp;23(2)(a) now says the Authority shall amend it where new information or documents that would affect it surface within <strong>six months</strong> of its issue, whether the Taxable Person provides them or the Authority obtains them from another source. That duty is the Authority&rsquo;s. It does not extend the 40 business days for a review request under Article&nbsp;28, so if you disagree with an estimated assessment, ask for the review in time and send further documents as they come.</p>

      <h2 style={H3}>Late evidence at reconsideration</h2>
      <p>A new Article&nbsp;29(5) lets the FTA, when reviewing a reconsideration request, accept documents and evidence the taxpayer did not submit during the audit, &ldquo;if it is established that there were reasonable grounds that prevented their submission&rdquo;. It is not an open door: the reason for the delay has to be shown.</p>

      <h2 style={H3}>Refunds held for verification</h2>
      <p>Article&nbsp;39(2)(d) allows the Authority to decline to refund a residual amount where it finds &ldquo;serious grounds of suspected Tax Evasion, or serious grounds requiring the verification of the validity of the transactions or facts relating to such refund request&rdquo;, until the verification procedures are complete. The Ministry describes this as a temporary suspension. Article&nbsp;38(5), also amended, says the Authority reviews a refund application together with the Tax Return, Voluntary Disclosure or Tax Assessment the credit balance arises from, under its internal procedures. One limit is in the taxpayer&rsquo;s favour: being under audit is not on its own a reason to hold back a refund unless conditions set in a decision of the Authority&rsquo;s board of directors are met (Art.&nbsp;39(2)(b)). In practice, a refund claim moves faster when the evidence for the transactions behind it is ready before it is asked for. This sits alongside {ilink('fta-decision-13-supplier-verification', 'the supplier checks in FTA Decision 13')}.</p>

      <h2 style={H3}>Settling penalties under appeal</h2>
      <p>A new Article&nbsp;50(3) lets the FTA, with the approval of the committee formed under Article&nbsp;50, settle administrative penalties that are under appeal before the competent court, before a final judgment. The settlement may provide for instalments, waiver, or refund in whole or in part, in the cases and on the conditions a Cabinet decision sets. The agreement goes to the court for ratification and ends the case to the extent it covers.</p>

      <h2 style={H3}>The procedural changes</h2>
      <ul>
        <li>Unannounced entry to premises needs the prior written consent of the Director General or a delegate, and a Public Prosecution permit for a residence (Art.&nbsp;16(5)).</li>
        <li>Audits run in the Authority&rsquo;s official working hours; only exceptionally, in cases of necessity, outside them by decision of the Director General or a delegate (Art.&nbsp;18).</li>
        <li>A criminal case starts only on a written request of the Director General or a delegate. Before that, on serious evidence of a crime, the Director General may ask the Public Prosecution for precautionary measures over evidence and funds where there is a risk of their loss or concealment, and for a travel ban where there is a risk of flight; doing so does not itself start a case (Art.&nbsp;26(1)).</li>
        <li>Collection: the Director General&rsquo;s decision to pay is sent within five business days with the assessments attached and is enforceable through the execution judge, and assets can be seized on petition to the Urgent Matters Judge where tax is at risk (Art.&nbsp;40).</li>
        <li>Judicial officers may make visual recordings of business premises and storage places, and the recordings are evidence (Art.&nbsp;52).</li>
        <li>Clauses of Article&nbsp;46, on limitation periods, are also marked as amended.</li>
        <li>A new Article&nbsp;55&nbsp;bis shares e-invoicing revenues and penalties between the Federal Government and the emirates.</li>
      </ul>

      <h2 style={H3}>What to do now</h2>
      <ul>
        <li><strong>If the FTA has assessed a return, do not plan a voluntary disclosure to reduce it.</strong> Diary the 40-business-day deadline for a review request under Article&nbsp;28 instead.</li>
        <li><strong>Answer an estimated assessment</strong> with the documents that change it: the review request is due within 40 business days, and the Authority must take account of new documents that surface within six months.</li>
        <li><strong>Produce everything at audit.</strong> Late evidence is accepted only with a reason, and substance over form is discretionary: neither replaces a complete file.</li>
        <li><strong>Before a refund claim</strong>, assemble the invoices, contracts and payment proof for the larger transactions behind it.</li>
      </ul>
      <p>We handle {link('service-tax-advisory', 'FTA audits, reconsiderations and disclosures')} alongside the regular {link('service-vat', 'VAT')} and {link('service-corporate-tax', 'Corporate Tax')} filings.</p>

      {artNote('Written from the consolidated text of Federal Decree-Law No. 28 of 2022 on Tax Procedures and its amendments as published by the Ministry of Finance, posted on the Federal Tax Authority’s website on 11 December 2026, which marks each provision changed by Federal Decree-Law No. 15 of 2026 (issued 2 October 2026, listed as effective 10 November 2026), and the Ministry of Finance’s announcement of 11 December 2026, which gives 15 November 2026. We had not seen the amending Decree-Law itself. The consolidated text is not an official translation; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('fta-decision-4-accounting-records', 'The standard for scanned and electronic records →')}</li>
          <li>{ilink('fta-decision-13-supplier-verification', 'Supplier checks before you claim input VAT →')}</li>
          <li>{link('service-tax-advisory', 'Tax advisory and FTA matters →')}</li>
        </ul>
      </div>
    </div>
  );
}

function CTLossTransfer2026Body({ onNav }) {
  const link = (page, label) => (
    <a href={pathForPage(page)} onClick={(e) => { e.preventDefault(); onNav(page); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  const ilink = (slug, label) => (
    <a href={pathForInsight(slug)} onClick={(e) => { e.preventDefault(); onNav('insight', slug); }}
      style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, textDecoration: 'none' }}>{label}</a>
  );
  return (
    <div className="container" style={ART}>
      <p style={LEAD}>On 27&nbsp;November the Federal Tax Authority published two short Public Clarifications on moving a Corporate Tax loss from one company to another under Article&nbsp;38 of the Corporate Tax Law. <strong>CTP013</strong> says the 75% common ownership must sit with <strong>one</strong> owner: two shareholders cannot add their stakes together. <strong>CTP014</strong> says that ownership must run <strong>from the start of the period in which the loss arose to the end of the period in which it is used</strong>, which limits what can move in the year a company is set up or bought.</p>

      <div style={{ borderLeft: '3px solid var(--aa-cyan)', background: 'var(--aa-surface-off)', padding: '16px 20px', margin: '0 0 28px' }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>In short &middot; CTP013 and CTP014</div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15.5, lineHeight: 1.6 }}>
          <li><strong>One owner, at least 75%</strong> of both companies, directly or indirectly, where the link is a common owner; stakes of different owners are not added together (CTP013). A company holding 75% of the other also qualifies.</li>
          <li><strong>That owner can be anyone:</strong> a company or an individual, resident or not, exempt or outside Corporate Tax (CTP013).</li>
          <li><strong>Continuous ownership</strong> from the start of the loss period to the end of the period of use (CTP014).</li>
          <li><strong>A new subsidiary&rsquo;s first-year loss</strong> can go up to its parent; the parent&rsquo;s loss of that year cannot go down to it (CTP014).</li>
          <li><strong>Bought mid-year:</strong> neither company&rsquo;s loss for that year can move between them (CTP014).</li>
        </ul>
      </div>

      <h2 style={H3}>The rule being clarified</h2>
      <p>Article&nbsp;38(1) lets a Tax Loss, or part of it, be set against another Taxable Person&rsquo;s Taxable Income where all eight conditions are met: both are juridical persons; both are Resident Persons; one holds at least 75% of the other, directly or indirectly, or a third person holds at least 75% of each; that common ownership exists from the start of the tax period in which the loss is incurred to the end of the tax period in which it is offset; neither is an Exempt Person; neither is a Qualifying Free Zone Person; their financial years end on the same date; and they use the same accounting standards.</p>

      <h2 style={H3}>CTP013: one owner, not a total</h2>
      <p>&ldquo;It is not possible to aggregate the ownership interest of several third Persons in determining if the 75% ownership condition is met. The condition is met only if there is a single third Person that has an ownership interest in both Taxable Persons, either directly or indirectly.&rdquo; The FTA&rsquo;s example: Mr&nbsp;C and Mr&nbsp;D each own 50% of Company&nbsp;A and 50% of Company&nbsp;B. Between them they own everything, but neither reaches 75%, so a loss of A cannot be set against B&rsquo;s income, or the other way round.</p>
      <p>The common owner itself need not be a Taxable Person. It may be a juridical or a natural person, and a Resident Person, a Non-Resident Person, an Exempt Person, or a person not subject to Corporate Tax. So two sister companies wholly owned by one individual can meet this test; two companies owned 50:50 by two people, as in the FTA&rsquo;s example, cannot.</p>

      <h2 style={H3}>CTP014: unbroken from start to finish</h2>
      <p>The 75% condition &ldquo;must be met from the start of the Tax Period in which the Tax Loss is incurred to the end of the Tax Period in which the Tax Loss is offset against Taxable Income of another Taxable Person&rdquo;. For a loss carried forward, the test runs from the start of the transferor&rsquo;s loss period to the end of the transferee&rsquo;s period of use. Only the ownership condition has to run continuously; the other Article&nbsp;38(1) conditions are tested in the period in which the loss is used.</p>
      <p>The two FTA examples, both on calendar-year tax periods:</p>
      <ul>
        <li><strong>New subsidiary.</strong> Company&nbsp;A, incorporated before 2024, has owned 100% of Company&nbsp;B since B was incorporated on 1&nbsp;March&nbsp;2024. B&rsquo;s 2024 loss can go to A: ownership runs from B&rsquo;s incorporation. A&rsquo;s 2024 loss cannot go to B: the test for A&rsquo;s loss starts on 1&nbsp;January&nbsp;2024, when B did not yet exist.</li>
        <li><strong>Acquisition.</strong> Company&nbsp;C bought 100% of Company&nbsp;D on 1&nbsp;July&nbsp;2024. Neither D&rsquo;s 2024 loss nor C&rsquo;s 2024 loss can move between them, because the ownership did not exist from 1&nbsp;January&nbsp;2024.</li>
      </ul>
      <p>In the FTA&rsquo;s words, the restriction &ldquo;effectively limits the transfer of Tax Losses to the Tax Period in which the transferee Taxable Person is incorporated, unless the transferee Taxable Person is incorporated from the beginning of the Tax period in which the Tax Loss arose&rdquo;. In later tax periods a loss may be transferred under the normal Article&nbsp;38(1) conditions.</p>

      <h2 style={H3}>The limits that still apply</h2>
      <ul>
        <li><strong>The 75% cap.</strong> The total loss set off may not exceed the amount Article&nbsp;37(2) allows: 75% of the receiving company&rsquo;s Taxable Income for the period, before loss relief, unless a Cabinet decision sets another percentage or an exception (Art.&nbsp;38(2)(b)).</li>
        <li><strong>Own losses first.</strong> A company sets its own carried-forward losses against its income before a transferred loss can be used (Art.&nbsp;37(4)).</li>
        <li><strong>The transferor gives the loss up.</strong> It reduces its available losses by the amount transferred (Art.&nbsp;38(2)(c)).</li>
        <li><strong>Some losses cannot be relieved at all:</strong> those incurred before Corporate Tax began, before a person became a Taxable Person, or from an asset or activity whose income is exempt or otherwise not taken into account (Art.&nbsp;37(3)). Article&nbsp;37(3) is written for loss relief generally; we read it as applying to transferred losses too.</li>
        <li><strong>A change of ownership can end carried-forward losses.</strong> Under Article&nbsp;39, a company carries losses forward only if the same person or persons kept at least 50% throughout or, after a change of more than 50%, it carries on the same or a similar business; listed companies are outside this test. It sits alongside the 75% test and matters in an acquisition like the one above.</li>
      </ul>


      <h2 style={H3}>What to check</h2>
      <ul>
        <li><strong>Draw the shareholding chart</strong> for each pair of companies and find one owner with 75% of both, counting indirect holdings.</li>
        <li><strong>Check the dates</strong>: when each company was incorporated or acquired, against the first day of the loss period.</li>
        <li><strong>Confirm the other conditions in the year of use</strong>: both juridical persons and Resident Persons, same year-end, same accounting standards, no Qualifying Free Zone Person, no Exempt Person.</li>
        <li><strong>Before restructuring or bringing in a shareholder</strong>, test whether the change breaks the 75% chain for losses not yet used.</li>
      </ul>
      <p>Our {link('service-corporate-tax', 'Corporate Tax')} work reviews group loss positions before each return. {ilink('uae-corporate-tax-guide-sme', 'The UAE Corporate Tax guide →')}</p>

      {artNote('Written from the Federal Tax Authority’s Public Clarifications CTP013 (Ownership interest requirement for the transfer of Tax Losses under Article 38(1)(c) of the Corporate Tax Law) and CTP014 (Continuity of ownership interest requirement for the transfer of Tax Losses under Article 38(1)(d)), both listed by the FTA with an issue date of 27 November 2026, and Articles 37 to 39 of Federal Decree-Law No. 47 of 2022, taken from the Ministry of Finance’s English text of the Decree-Law as issued in 2022; Article 38(1) matches the text quoted in CTP013 and CTP014. The FTA states that a Public Clarification does not amend the law and is effective from the date the legislation took effect. The English texts are unofficial translations; the Arabic governs. General information on published law, not advice on your own position.')}

      <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20 }}>
        <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>Related</div>
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 15 }}>
          <li>{ilink('uae-corporate-tax-guide-sme', 'UAE Corporate Tax for SMEs →')}</li>
          <li>{ilink('taxp010-free-zone-designated-zone', 'Free zone or designated zone: TAXP010 →')}</li>
          <li>{link('service-corporate-tax', 'Corporate Tax compliance and filing →')}</li>
        </ul>
      </div>
    </div>
  );
}

const INSIGHT_BODIES = {
  'cash-payments-input-vat-2027': CashThresholdInputVat2027Body,
  'md-269-e-invoicing-exclusions': EInvoiceExclusionsMD269Body,
  'tax-procedures-law-amendments-2026': TaxProceduresAmendments2026Body,
  'ctp013-ctp014-tax-loss-transfer': CTLossTransfer2026Body,
  'taxp010-free-zone-designated-zone': FreeZoneDesignatedZone2026Body,
  'fta-decision-17-employee-benefits-input-vat': EmployeeBenefitsInputTax2026Body,
  'fta-decision-15-corporate-tax-exemption': CTExemptionApplications2026Body,
  'vat-executive-regulation-amendments-october-2026': ERAmendments2026Body,
  'uae-tax-changes-october-2026': OctoberChangesBody,
  'fta-decision-4-accounting-records': RecordCopyStandardBody,
  'fta-decision-13-supplier-verification': SupplierVerificationBody,
  'small-business-relief-evidence-test': SBREvidenceBody,
  'small-business-relief-extended-2029': SBRExtendedBody,
  'ifrs-financial-statements-uae': IFRSStatementsBody,
  'uae-vat-guide-dubai': VATGuideBody,
  'outsourced-bookkeeping-dubai': BookkeepingGuideBody,
  'uae-corporate-tax-guide-sme': CorporateTaxGuideBody,
  'cost-of-equity-gcc-buildup': CostOfEquityBody,
  'dcf-terminal-values-family-office': DCFTerminalBody,
  'working-capital-pegs-uae-deals': WorkingCapitalPegBody,
  'transfer-pricing-thresholds-board': TransferPricingBody,
  'reconciliation-resolve-to-zero': ReconciliationBody,
  'control-framework-erp-migrations': ControlFrameworkBody,
  'designated-zone-reclassification': DesignatedZoneBody,
  'uae-corporate-tax-is-coming': CorporateTaxComingBody,
  'management-accounts-that-drive-decisions': ManagementAccountsBody,
  'protecting-cash-flow-downturn': CashFlowBody,
  'economic-substance-regulations-uae': ESRBody,
  'uae-vat-5-percent-primer': VATPrimerBody,
  'bookkeeping-foundation': BookkeepingFoundationBody,
  'free-zone-qualifying-income': FreeZoneArticleBody,
  'uae-e-invoicing-explained': EInvoiceExplainedBody,
  'uae-e-invoicing-deadlines-phases': EInvoiceDeadlinesBody,
  'choosing-accredited-service-provider-asp': ChoosingASPBody,
  'prepare-erp-for-uae-e-invoicing': PrepareERPBody,
};

// ---------- Single article ----------
const ARTICLE_CHUNKS_REQUESTED = new Set();

function InsightArticlePage({ onNav, slug }) {
  const article = insightBySlug(slug) || DEFAULT_INSIGHT;
  // Article bodies live in per-article chunks (see scripts/build.mjs). The page
  // a visitor lands on already carries its own chunk; moving BETWEEN articles
  // client-side has to fetch the next one. Until it arrives the article renders
  // without its body — header, meta and related links are all present — and it
  // fills in on load. A direct visit never hits this path.
  const [, forceBody] = React.useState(0);
  const Body = INSIGHT_BODIES[article.slug] || null;
  React.useEffect(() => {
    if (Body) return;
    const file = (window.AAArticleChunks || {})[article.slug];
    if (!file) return;
    const src = '/dist/articles/' + file;
    if (ARTICLE_CHUNKS_REQUESTED.has(file)) return;
    ARTICLE_CHUNKS_REQUESTED.add(file);
    const el = document.createElement('script');
    el.src = src;
    el.onload = () => forceBody((n) => n + 1);
    // Retryable: a failed fetch must not strand the article for the whole
    // session. The Set is populated before the load resolves, so without this
    // one 404 makes every later visit short-circuit and show the placeholder.
    el.onerror = () => { ARTICLE_CHUNKS_REQUESTED.delete(file); forceBody((n) => n + 1); };
    document.head.appendChild(el);
  }, [article.slug, Body]);
  // Topic-scored, link-spread — see relatedInsights() in routes.js. Was
  // `.slice(0, 3)`, i.e. the three newest on every single article.
  const related = (window.AARoutes.relatedInsights || (() => []))(article.slug, 3);
  const openInsight = (e, s) => { e.preventDefault(); onNav('insight', s); };

  return (
    <div>
      <article style={{ background: '#fff' }}>
        <section className="aa-hero-image" style={{ position: 'relative', overflow: 'hidden', padding: '64px 0 48px' }}>
          <HeroPhoto name="chess-bishop" priority alt="A single crystal chess bishop standing in cool blue mist — the considered advisor" />
          <div className="aa-hero-image__bg" aria-hidden="true" />
          <div className="container" style={{ maxWidth: 820, padding: '0 32px', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', gap: 8, fontSize: 12, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 32 }}>
              <a href={pathForPage('insights')} onClick={(e) => {e.preventDefault();onNav('insights');}} style={{ color: 'rgba(255,255,255,0.85)' }}>Insights</a>
              <span>/</span>
              <span>{article.tag}</span>
            </div>
            <div className="eyebrow" style={{ marginBottom: 16, color: 'var(--aa-cyan-200)' }}>{article.tag} · {article.date} · {article.read} read</div>
            <h1 style={{
              fontFamily: 'var(--aa-font-display)', fontWeight: 700,
              fontSize: 'clamp(30px, 4.6vw, 56px)',
              textTransform: 'uppercase', letterSpacing: '0.01em',
              margin: 0, color: '#fff', lineHeight: 1.05, textWrap: 'balance'
            }}>
              {article.title}
            </h1>
            <div style={{ marginTop: 28, display: 'flex', gap: 24, fontSize: 13, color: 'rgba(255,255,255,0.75)', borderTop: '1px solid rgba(255,255,255,0.2)', borderBottom: '1px solid rgba(255,255,255,0.2)', padding: '16px 0', flexWrap: 'wrap' }}>
              <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Author</span> · <strong style={{ color: '#fff' }}>{article.author}</strong></div>
              {article.reviewer && <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Reviewed</span> · {article.reviewer}</div>}
              {article.reference && <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Sources</span> · {article.reference}</div>}
              {article.updated && <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Updated</span> · {article.updated}</div>}
              {article.added && <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Added to the site</span> · {article.added}</div>}
            </div>
          </div>
        </section>

        {Body
          ? <Body onNav={onNav}/>
          : (
            <div className="container" style={{ maxWidth: 820, padding: '32px', fontSize: 17, lineHeight: 1.75, color: 'var(--aa-charcoal-800)' }}>
              <p style={{ fontSize: 19, color: 'var(--aa-charcoal)', fontWeight: 500, lineHeight: 1.5 }}>
                {article.excerpt}
              </p>
              <div style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24, marginTop: 32 }}>
                <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>This note is in preparation</div>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--aa-charcoal)', lineHeight: 1.6 }}>
                  We are finalising this note for publication. If the topic is live for you now, we are happy to discuss your specific facts — reach the partner and directors directly through the contact page.
                </p>
                <button className="btn btn--primary btn--sm" style={{ marginTop: 16 }} onClick={() => onNav('contact')}>
                  Speak to the team
                  <i data-lucide="arrow-right" style={{ width: 14, height: 14 }}></i>
                </button>
              </div>
            </div>
          )}

        <div className="container" style={{ maxWidth: 820, padding: '0 32px 32px' }}>
          <div style={{ marginTop: 48, fontSize: 12, color: 'var(--aa-steel)', borderTop: '1px solid var(--aa-rule)', paddingTop: 16, lineHeight: 1.6 }}>
            This note is general guidance and does not constitute tax or legal advice. For an opinion on your facts, contact the firm directly.
          </div>
        </div>
      </article>

      {/* More */}
      <section className="section section--off">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">Related</div><h2>Continue reading.</h2></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {related.map((a) =>
            <a key={a.slug} href={pathForInsight(a.slug)} onClick={(e) => openInsight(e, a.slug)}
              aria-label={a.title + (a.published ? '' : ' (in preparation)')} style={{
              borderTop: '2px solid var(--aa-charcoal)', paddingTop: 18,
              textDecoration: 'none', color: 'inherit',
              display: 'flex', flexDirection: 'column', gap: 12
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
                  <span style={{ color: 'var(--aa-cyan-text)' }}>{a.tag}</span>
                  <span style={{ color: 'var(--aa-steel)' }}>{a.date}</span>
                </div>
                <div style={{ fontSize: 19, fontWeight: 600, color: 'var(--aa-charcoal)', lineHeight: 1.3 }}>{a.title}</div>
              </a>
            )}
          </div>
        </div>
      </section>
    </div>);

}

// ---------- Careers ----------
function CareersPage({ onNav }) {
  const CV_MAILTO = 'mailto:careers@aaccounting.me?subject=CV%20for%20your%20Talent%20Network&body=Hi%20Authentic%20Accounting%20team%2C%0A%0AAttached%20is%20my%20CV%20for%20your%20AI-managed%20talent%20bank.%20Brief%20note%20on%20what%20I%E2%80%99m%20looking%20for%3A%0A%0A%E2%80%94%0A%0AThank%20you.';

  return (
    <div>
      <section style={{ background: '#fff', borderBottom: '1px solid var(--aa-rule)', padding: '64px 0 56px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 64, alignItems: 'end' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Careers · Talent Network</div>
              <h1 style={{
                fontFamily: 'var(--aa-font-display)', fontWeight: 700,
                fontSize: 'clamp(44px, 6vw, 72px)',
                textTransform: 'uppercase', letterSpacing: '0.01em',
                margin: 0, color: 'var(--aa-charcoal)', lineHeight: 1.0
              }}>
                We hire every quarter. For <span style={{ color: 'var(--aa-cyan-text)' }}>ourselves</span> — and for our clients.
              </h1>
            </div>
            <p className="muted" style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>
              Rather than publish a list that goes stale by Wednesday, we keep an AI-managed CV bank. One CV, every brief, on the record.
            </p>
          </div>
        </div>
      </section>

      {/* What you get — the work itself */}
      <section className="section section--off">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">Working at the firm</div><h2>What the role looks like.</h2></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--aa-rule)', border: '1px solid var(--aa-rule)' }}>
            {[
            ['Real ownership', 'You sign your workpapers. Reviewers challenge but do not rewrite.', 'pen-tool'],
            ['Defined standards', 'A written Engagement Standards Manual — referenced, not vibed.', 'book-marked'],
            ['Time for craft', 'Quality function protects time for review, training and pro-bono.', 'clock'],
            ['Audit committee voice', 'Every Senior+ presents to a Board at least once a year.', 'mic']].
            map(([t, d, ic]) =>
            <div key={t} style={{ background: '#fff', padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <i data-lucide={ic} style={{ width: 24, height: 24, color: 'var(--aa-cyan-text)' }}></i>
                <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{t}</div>
                <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{d}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CV bank — the new heart of the page */}
      <section className="section">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">Talent network</div><h2>Send your CV once.<br/>We&rsquo;ll keep finding the match.</h2></div>

          <div style={{
            display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'start',
          }}>
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--aa-charcoal-800)', margin: 0 }}>
                There&rsquo;s rarely a week when a brief isn&rsquo;t on the desk &mdash; a Senior Associate for our Compliance bench, a VAT Manager for a free-zone trader, a CFO-on-secondment for a Sharjah manufacturer, a controls reviewer for a healthcare platform. Most never become posts. They move too fast.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--aa-charcoal-800)', marginTop: 16 }}>
                So instead of a job board, we run a quiet one. <strong style={{ color: 'var(--aa-charcoal)' }}>Send us your CV once.</strong> Our AI-managed talent index reads it, indexes your craft &mdash; ledger close vs.&nbsp;close-to-IPO, FTA filings vs.&nbsp;transfer pricing, audit-side vs.&nbsp;advisory-side &mdash; and watches every brief that lands. When a real match shows up, a partner reviews it and writes to you personally.
              </p>

              <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <a className="btn btn--primary" href={CV_MAILTO}>
                  <i data-lucide="mail" style={{ width: 16, height: 16 }}></i>
                  Send your CV
                </a>
                <a className="btn btn--ghost" href="mailto:careers@aaccounting.me" style={{ fontFamily: 'var(--aa-font-mono)', fontSize: 13, letterSpacing: '0.02em' }}>
                  careers@aaccounting.me
                </a>
              </div>

              <div style={{
                marginTop: 28, padding: '14px 18px',
                background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)',
                fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55,
              }}>
                PDFs, DOCX or a link to your portfolio site &mdash; all welcome. A short note on what you&rsquo;re looking for helps, but isn&rsquo;t required.
              </div>

              <p style={{ marginTop: 14, fontSize: 12.5, color: 'var(--aa-steel)', lineHeight: 1.55 }}>
                By sending your CV you consent to Authentic Accounting storing and processing it &mdash; including automated indexing to match you to roles, always with a partner&rsquo;s review before any contact &mdash; as described in our <a href={pathForPage('privacy')} onClick={(e) => { e.preventDefault(); onNav('privacy'); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600 }}>Privacy Policy</a>. We keep it for 18&nbsp;months; withdraw any time.
              </p>
            </div>

            <div style={{
              background: 'var(--aa-charcoal)', '--aa-cyan-text': 'var(--aa-cyan)', color: '#fff',
              padding: 32, position: 'relative', overflow: 'hidden',
            }}>
              <div className="eyebrow eyebrow--cyan-light" style={{ marginBottom: 18 }}>
                How the matching works
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {[
                  ['01', 'Indexed, not filed', 'Your CV is parsed into a skills graph: qualifications, sectors, jurisdictions, software, language pairs.'],
                  ['02', 'Matched on craft, not keywords', 'The system understands the difference between an FTA return and a transfer-pricing memo. No more lost-in-the-stack moments.'],
                  ['03', 'Surfaced when a brief fits', 'Each new role &mdash; ours or our clients&rsquo; &mdash; runs against the bank. The top matches are flagged to a partner the same day.'],
                  ['04', 'A human writes the first email', 'AI surfaces the match. A partner reads your CV before anyone reaches out. Always.'],
                ].map(([n, t, d]) => (
                  <div key={n} style={{ display: 'grid', gridTemplateColumns: '40px 1fr', gap: 14 }}>
                    <div className="mono" style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--aa-cyan-text)', paddingTop: 3 }}>{n}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15, color: '#fff', marginBottom: 4 }}>{t}</div>
                      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', lineHeight: 1.55 }} dangerouslySetInnerHTML={{ __html: d }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: 28, paddingTop: 18,
                borderTop: '1px solid rgba(255,255,255,0.14)',
                fontSize: 12, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em', lineHeight: 1.6,
              }}>
                We keep your CV in the bank for 18 months and re-confirm before any client introduction. Withdraw any time by replying to <span style={{ color: 'var(--aa-cyan-200)' }}>careers@aaccounting.me</span>.
              </div>
            </div>
          </div>

          {/* Who we keep an eye out for */}
          <div style={{
            marginTop: 56, paddingTop: 32, borderTop: '1px solid var(--aa-rule)',
          }}>
            <div className="eyebrow eyebrow--steel" style={{ marginBottom: 18 }}>Who we&rsquo;re always reading CVs for</div>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
              background: 'var(--aa-rule)', border: '1px solid var(--aa-rule)',
            }}>
              {[
                ['Compliance', 'Bookkeepers, VAT specialists, Corporate Tax preparers, IFRS reviewers, audit-side associates and managers.'],
                ['Advisory', 'Valuation analysts, M&A associates, due-diligence leads, financial modellers, controls reviewers.'],
                ['Client placements', 'Interim CFOs, financial controllers, group accountants and finance managers for our clients across UAE.'],
              ].map(([t, d]) => (
                <div key={t} style={{ background: '#fff', padding: '22px 24px' }}>
                  <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 8 }}>{t}</div>
                  <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>);

}

// ---------- Contact (one-screen enquiry form) ----------
// Service catalog — one name per service line, in the SAME names and order as
// the Services page cards (page-services.jsx allServices) and the footer
// columns (chrome.jsx). The wizard buttons and the card→wizard prefill match
// on the exact title string, so edits must land in all three places.
const CONTACT_SERVICES = [
  // Compliance
  'Outsourced accounting',
  'VAT compliance',
  'UAE Corporate Tax',
  'E-Invoicing support',
  'Financial statements',
  'Audit support',
  'Fixed asset tagging',
  // Advisory
  'Business valuations',
  'M&A support',
  'Financial due diligence',
  'Forensic accounting',
  'Internal controls',
  'Financial modeling',
  'CFO services',
  'Tax planning',
  'Feasibility studies',
  'Strategic advisory',
  // Fallback
  'Others',
];

function ContactPage({ onNav }) {
  // Pull intent once at component construction so the form starts with it ticked.
  const intent = (() => {
    try {
      const s = sessionStorage.getItem('aa_intent_service') || '';
      if (s) sessionStorage.removeItem('aa_intent_service');
      return s;
    } catch (err) { return ''; }
  })();
  // One screen: name, phone, email and service together (Dec 2026 audit:
  // the old three-step wizard asked for service, segment and timeline before
  // any contact details). A Services-page card pre-ticks its service.
  const [submitting, setSubmitting] = useStateP(false);
  const [submitted, setSubmitted] = useStateP(false);
  const [sendError, setSendError] = useStateP('');
  const [form, setForm] = useStateP({
    services: intent ? [intent] : [], name: '', entity: '', email: '', phone: '', context: '', timeline: '', segment: '',
    consent: false, marketing: false
  });
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleService = (s) => setForm((f) => ({
    ...f,
    services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
  }));

  const ready = !!(form.name.trim() && form.phone.trim() && form.email.trim() && form.consent && form.services.length);

  const handleSubmit = async () => {
    setSendError('');
    // The success screen promises a reply to this address — validate it like
    // the lead tools do instead of accepting anything non-empty.
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      setSendError('That email address doesn’t look right — please check it so we can reply to you.');
      return;
    }
    if ((form.phone.match(/\d/g) || []).length < 7) {
      setSendError('That phone number looks too short — please include the country or area code.');
      return;
    }
    setSubmitting(true);
    try {
      await window.AAContactSheet.submit(form);
      setSubmitted(true);
      // The wizard is the PRIMARY lead path — report it like the lead tools do,
      // so GA4 key events measure every conversion source.
      if (window.gtag) window.gtag('event', 'generate_lead', { event_category: 'contact-wizard', event_label: form.services.join(', ') || 'unspecified' });
    } catch (err) {
      setSendError('Could not send your request. Please try again, or email info@aaccounting.me / WhatsApp +971 56 548 4635 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section style={{ background: '#fff', borderBottom: '1px solid var(--aa-rule)', padding: '56px 0' }}>
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Contact</div>
          <h1 style={{
            fontFamily: 'var(--aa-font-display)', fontWeight: 700,
            fontSize: 'clamp(40px, 5.5vw, 64px)',
            textTransform: 'uppercase', letterSpacing: '0.01em',
            margin: 0, color: 'var(--aa-charcoal)', lineHeight: 1.05, textWrap: 'balance'
          }}>
            Start a structured conversation.
          </h1>
        </div>
      </section>

      <section className="section section--off">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'start' }}>
          {/* Left: contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="divider-thick">
              <div className="eyebrow eyebrow--charcoal">Find us</div>
              <div style={{ marginTop: 14, fontSize: 14, color: 'var(--aa-charcoal)', lineHeight: 1.75 }}>
                <div style={{ fontWeight: 600 }}>Office 406, Mai Tower</div>
                <div style={{ color: 'var(--aa-steel-700)' }}>Al Nahda 1, Dubai, UAE</div>
              </div>
            </div>

            <div className="divider-thick">
              <div className="eyebrow eyebrow--charcoal">Office hours</div>
              <div style={{ marginTop: 14, fontSize: 14, color: 'var(--aa-charcoal)', lineHeight: 1.75 }}>
                <div style={{ fontWeight: 600 }}>Monday to Saturday, 10 AM to 6 PM</div>
                <div style={{ color: 'var(--aa-steel-700)' }}>UAE time (GST, UTC+4). Closed Sunday.</div>
              </div>
            </div>

            <div className="divider-thick">
              <div className="eyebrow eyebrow--charcoal">Phone</div>
              <div style={{ marginTop: 14, fontSize: 14, color: 'var(--aa-charcoal)', lineHeight: 1.9 }}>
                <div><a href="tel:+97143960399" style={{ color: 'inherit', textDecoration: 'none' }}>+971 4 396 0399</a></div>
                <div><a href="tel:+971565484635" style={{ color: 'inherit', textDecoration: 'none' }}>+971 56 548 4635</a></div>
              </div>
            </div>

            <div className="divider-thick">
              <div className="eyebrow eyebrow--charcoal">Email</div>
              <div style={{ marginTop: 14, fontSize: 14, color: 'var(--aa-charcoal)', lineHeight: 1.9 }}>
                <div><span style={{ color: 'var(--aa-steel)', display: 'inline-block', width: 90 }}>General</span> <a href="mailto:info@aaccounting.me" style={{ color: 'inherit', textDecoration: 'none' }}>info@aaccounting.me</a></div>
                <div><span style={{ color: 'var(--aa-steel)', display: 'inline-block', width: 90 }}>Careers</span> <a href="mailto:careers@aaccounting.me" style={{ color: 'inherit', textDecoration: 'none' }}>careers@aaccounting.me</a></div>
              </div>
            </div>

            <div className="divider-thick">
              <div className="eyebrow eyebrow--charcoal">WhatsApp & Social</div>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
                <a href="https://wa.me/971565484635" target="_blank" rel="noopener" style={{ color: 'var(--aa-charcoal)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <i data-lucide="message-circle" style={{ width: 16, height: 16 }}></i>+971 56 548 4635
                </a>
                <a href="https://www.linkedin.com/company/14621146/" target="_blank" rel="noopener" style={{ color: 'var(--aa-charcoal)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <i data-lucide="briefcase" style={{ width: 16, height: 16 }}></i>LinkedIn
                </a>
                <a href="https://www.facebook.com/aaccounting.me/" target="_blank" rel="noopener" style={{ color: 'var(--aa-charcoal)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <i data-lucide="users" style={{ width: 16, height: 16 }}></i>Facebook
                </a>
                <a href="https://www.youtube.com/@authenticaccounting" target="_blank" rel="noopener" style={{ color: 'var(--aa-charcoal)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <i data-lucide="play-circle" style={{ width: 16, height: 16 }}></i>YouTube
                </a>
              </div>
            </div>

            <div className="divider-thick">
              <div className="eyebrow eyebrow--charcoal">Response time</div>
              <div style={{ marginTop: 14, fontSize: 14, color: 'var(--aa-steel-700)', lineHeight: 1.6 }}>
                Scoping note within <strong style={{ color: 'var(--aa-charcoal)' }}>two business days</strong>. Fee indication within three.
              </div>
            </div>
          </div>

          {/* Right: wizard */}
          <div id="aa-contact-wizard" style={{ background: '#fff', border: '1px solid var(--aa-rule)', scrollMarginTop: 128 }}>
            {submitted ?
            <div style={{ padding: '64px 32px', textAlign: 'center' }}>
              <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 16 }}>Request received</div>
              <h2 style={{
                fontFamily: 'var(--aa-font-display)', fontWeight: 700, fontSize: 32,
                textTransform: 'uppercase', letterSpacing: '0.01em',
                margin: '0 0 16px', color: 'var(--aa-charcoal)', lineHeight: 1.1
              }}>
                Scoping note within two business days.
              </h2>
              <p style={{ fontSize: 15, color: 'var(--aa-steel-700)', lineHeight: 1.65, maxWidth: 420, margin: '0 auto 28px' }}>
                Thank you{form.name.trim() ? ', ' + form.name.trim().split(/\s+/)[0] : ''}. We received your request for <strong style={{ color: 'var(--aa-charcoal)' }}>{form.services.join(', ')}</strong>.
                A member of the team will reply to <strong style={{ color: 'var(--aa-charcoal)' }}>{form.email}</strong>.
              </p>
              <button className="btn btn--ghost btn--sm" onClick={() => onNav('home')}>Back to home</button>
            </div> :

            <>
            <div style={{ padding: '18px 32px', borderBottom: '2px solid var(--aa-charcoal)', background: 'var(--aa-surface-off)' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--aa-charcoal)' }}>Tell us how to reach you</div>
              <div style={{ marginTop: 4, fontSize: 13, color: 'var(--aa-steel)' }}>One short form. Fields marked <span style={{ color: 'var(--aa-negative)' }}>*</span> are required.</div>
            </div>

            <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="aa-contact-grid">
                <label className="field">
                  <div className="field__label">Your name <span style={{ color: 'var(--aa-negative)' }}>*</span></div>
                  <input className="field__input" autoComplete="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Full name" />
                </label>
                <label className="field">
                  <div className="field__label">Phone / WhatsApp <span style={{ color: 'var(--aa-negative)' }}>*</span></div>
                  <input className="field__input" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+971 …" />
                </label>
                <label className="field">
                  <div className="field__label">Email <span style={{ color: 'var(--aa-negative)' }}>*</span></div>
                  <input className="field__input" type="email" autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="name@company.ae" />
                </label>
                <label className="field">
                  <div className="field__label">Company <span style={{ color: 'var(--aa-steel)', fontWeight: 400 }}>(optional)</span></div>
                  <input className="field__input" autoComplete="organization" value={form.entity} onChange={(e) => update('entity', e.target.value)} placeholder="Company name" />
                </label>
              </div>

              <div>
                <div className="field__label">What do you need help with? <span style={{ color: 'var(--aa-negative)' }}>*</span> <span style={{ color: 'var(--aa-steel)', fontWeight: 400 }}>Select all that apply.</span></div>
                <div role="group" aria-label="What do you need help with? Select all that apply." style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                  {CONTACT_SERVICES.map((s) => {
                    const on = form.services.includes(s);
                    return (
                      <button key={s} type="button" onClick={() => toggleService(s)} aria-pressed={on} style={{
                        padding: '8px 12px',
                        background: on ? 'var(--aa-charcoal)' : '#fff',
                        color: on ? '#fff' : 'var(--aa-charcoal)',
                        border: '1px solid ' + (on ? 'var(--aa-charcoal)' : 'var(--aa-rule-strong)'),
                        cursor: 'pointer', fontFamily: 'var(--aa-font-sans)', fontSize: 13, fontWeight: 500,
                        display: 'inline-flex', alignItems: 'center', gap: 6
                      }}>
                        {on && <span aria-hidden="true" style={{ color: 'var(--aa-cyan)', fontWeight: 700 }}>✓</span>}
                        <span>{s}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="field">
                <div className="field__label">Anything we should know? <span style={{ color: 'var(--aa-steel)', fontWeight: 400 }}>(optional)</span></div>
                <textarea className="field__textarea" rows={3} value={form.context} onChange={(e) => update('context', e.target.value)} placeholder="Your deadline, the period, the system you use, or the question you have." />
              </label>

              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} style={{ marginTop: 3, width: 16, height: 16, flexShrink: 0 }} />
                <span>I agree to Authentic Accounting processing my details to respond to my enquiry, as described in the <a href={pathForPage('privacy')} onClick={(e) => { e.preventDefault(); onNav('privacy'); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600 }}>Privacy Policy</a>. <span style={{ color: 'var(--aa-negative)' }}>*</span></span>
              </label>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.marketing} onChange={(e) => update('marketing', e.target.checked)} style={{ marginTop: 3, width: 16, height: 16, flexShrink: 0 }} />
                <span>Optional: send me occasional UAE tax &amp; compliance updates. Unsubscribe any time.</span>
              </label>
              {sendError ? <p role="alert" style={{ margin: 0, fontSize: 13, color: 'var(--aa-negative)', lineHeight: 1.5 }}>{sendError}</p> : null}
              {!ready ?
                <p style={{ margin: 0, fontSize: 12, color: 'var(--aa-steel)', lineHeight: 1.5 }}>To send: fill the fields marked <span style={{ color: 'var(--aa-negative)' }}>*</span>, pick at least one service and tick the consent box.</p> : null}
            </div>

            <div style={{
              padding: '20px 32px', borderTop: '1px solid var(--aa-rule)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap',
              background: 'var(--aa-surface-off)'
            }}>
              <div style={{ fontSize: 13, color: 'var(--aa-steel-700)' }}>We will respond within two business days.</div>
              <button
                className="btn btn--primary btn--sm"
                onClick={handleSubmit}
                disabled={submitting || !ready}
                style={{ opacity: submitting || !ready ? 0.45 : 1, cursor: submitting || !ready ? 'not-allowed' : 'pointer' }}>
                {submitting ? 'Sending…' : 'Send enquiry'}
              </button>
            </div>
            </>
            }
          </div>
        </div>
      </section>
    </div>);

}

// ---------- Industry landing pages (config-driven) ----------
const INDUSTRIES = {
  'industry-real-estate': {
    crumb: 'Real Estate', eyebrow: 'Industry · Real estate & property',
    h1a: 'Real estate accounting.', h1b: 'Built for UAE property.', intent: 'Outsourced accounting', cta: 'Talk to us about real estate',
    intro: 'Accounting, tax and audit support for UAE developers, property companies and jointly-owned-property management companies — from off-plan revenue recognition to service-charge and escrow accounting.',
    glance: [['Sector', 'Real estate & property'], ['Revenue', 'IFRS 15'], ['Leases', 'IFRS 16'], ['VAT', 'Residential vs commercial'], ['Also', 'Developer valuations'], ['Engagement', 'Retained or project'], ['Pricing', 'Customised to your scope']],
    covers: [['book-open', 'Bookkeeping & service charges', 'Day-to-day accounting plus service-charge ledgers and Owners’-Committee / management-company reporting.'], ['file-check', 'VAT on property', 'Correct treatment across residential, commercial and mixed-use supplies.'], ['landmark', 'Corporate Tax & free zone', 'Taxable-income computation, rental income and free-zone analysis for property holdings.'], ['building-2', 'Statements & valuations', 'Audit-ready IFRS statements and independent developer-side valuations.']],
    considerations: [['trending-up', 'IFRS 15 revenue recognition', 'Off-plan sales recognised over time vs at handover — the single biggest judgement on a developer’s books.'], ['key-round', 'IFRS 16 leases', 'Lessor and lessee accounting for leases, with the right-of-use and lease-liability mechanics.'], ['wallet', 'Service-charge & escrow', 'Service-charge accounting and RERA escrow discipline kept separate and auditable.'], ['percent', 'VAT treatment', 'First supply of new residential zero-rated, subsequent residential exempt, commercial at 5%.']],
    related: [['service-bookkeeping', 'Outsourced bookkeeping'], ['service-vat', 'VAT compliance'], ['service-financial-statements', 'Financial statements'], ['service-valuations', 'Business valuations']],
  },
  'industry-construction': {
    crumb: 'Construction & Contracting', eyebrow: 'Industry · Construction & contracting',
    h1a: 'Construction accounting.', h1b: 'Costed to completion.', intent: 'Outsourced accounting', cta: 'Talk to us about construction',
    intro: 'Accounting and advisory for UAE contractors and sub-contractors — over-time revenue, work-in-progress, retention and project costing that hold up at audit.',
    glance: [['Sector', 'Construction & contracting'], ['Revenue', 'IFRS 15 (over time)'], ['Tracks', 'WIP & cost-to-complete'], ['Watch', 'Retention & variations'], ['Output', 'Project costing'], ['Engagement', 'Retained or project'], ['Pricing', 'Customised to your scope']],
    covers: [['hard-hat', 'Project bookkeeping & costing', 'Per-project cost ledgers, committed-cost tracking and contract margins.'], ['trending-up', 'Revenue & WIP', 'Over-time revenue and work-in-progress under IFRS 15, computed and evidenced.'], ['file-check', 'VAT on construction', 'VAT on contracts, milestones and sub-contractor chains, correctly handled.'], ['clipboard-check', 'Audit support & CFO', 'Audit-ready files and CFO-level oversight of cash and project profitability.']],
    considerations: [['trending-up', 'IFRS 15 over time', 'Revenue recognised over time on a cost-to-cost (input) basis, re-estimated each period.'], ['layers', 'WIP & cost-to-complete', 'Disciplined estimates of cost-to-complete — where most contractor profit is won or lost.'], ['hand-coins', 'Retention', 'Retention receivable and payable tracked and aged separately from trade balances.'], ['file-warning', 'Variations & claims', 'Variation orders, claims and onerous-contract provisions assessed and documented.']],
    related: [['service-bookkeeping', 'Outsourced bookkeeping'], ['service-audit-support', 'Audit support'], ['service-financial-statements', 'Financial statements'], ['service-cfo', 'CFO services']],
  },
  'industry-trading': {
    crumb: 'Trading & Distribution', eyebrow: 'Industry · Trading & distribution',
    h1a: 'Trading accounting.', h1b: 'Margin you can see.', intent: 'Outsourced accounting', cta: 'Talk to us about trading',
    intro: 'Accounting, VAT and Corporate Tax for UAE trading and distribution businesses — inventory, COGS, import/export VAT and the margin analysis that runs the business.',
    glance: [['Sector', 'Trading & distribution'], ['Inventory', 'IAS 2'], ['VAT', 'Imports & reverse charge'], ['Zones', 'Designated-zone rules'], ['Output', 'Margin analysis'], ['Engagement', 'Retained'], ['Pricing', 'Customised to your scope']],
    covers: [['boxes', 'Bookkeeping & inventory', 'Perpetual inventory, COGS and landed-cost capture across SKUs and warehouses.'], ['file-check', 'VAT on imports & exports', 'Import VAT, reverse charge, exports and designated-zone treatment, handled correctly.'], ['landmark', 'Corporate Tax', 'Taxable-income computation and free-zone analysis for trading entities.'], ['scan-line', 'Stock & asset controls', 'Stock-count discipline and a fixed-asset register that ties to the ledger.']],
    considerations: [['boxes', 'Inventory & COGS', 'Valuation under IAS 2 (FIFO or weighted average) and accurate cost of goods sold.'], ['ship', 'Import VAT & reverse charge', 'Self-accounting for import VAT and the reverse-charge mechanism on cross-border buys.'], ['map-pin', 'Designated zones', 'When goods in a designated zone stay outside scope — and when they become taxable.'], ['percent', 'Landed cost & margin', 'Duty, freight and handling loaded into cost so reported margin is real.']],
    related: [['service-bookkeeping', 'Outsourced bookkeeping'], ['service-vat', 'VAT compliance'], ['service-corporate-tax', 'Corporate Tax'], ['service-fixed-asset-tagging', 'Fixed asset tagging']],
  },
  'industry-hospitality': {
    crumb: 'Hospitality & F&B', eyebrow: 'Industry · Hospitality, F&B & restaurants',
    h1a: 'Hospitality accounting.', h1b: 'Outlet by outlet.', intent: 'Outsourced accounting', cta: 'Talk to us about hospitality',
    intro: 'Accounting for UAE hotels, restaurants and F&B groups — multi-outlet consolidation, daily sales reconciliation, food-cost control and the fees unique to the sector.',
    glance: [['Sector', 'Hospitality & F&B'], ['Scope', 'Multi-outlet'], ['Daily', 'POS reconciliation'], ['Watch', 'Service & municipality fees'], ['Control', 'Food cost'], ['Engagement', 'Retained'], ['Pricing', 'Customised to your scope']],
    covers: [['utensils', 'Multi-outlet bookkeeping', 'Per-outlet ledgers consolidated into one group view you can compare.'], ['file-check', 'VAT on F&B', 'VAT across dine-in, delivery and aggregators, correctly accounted.'], ['line-chart', 'Management accounts', 'Prime-cost and outlet-level reporting that drives daily decisions.'], ['briefcase', 'CFO & statements', 'CFO oversight and audit-ready financial statements for the group.']],
    considerations: [['receipt', 'Daily sales reconciliation', 'POS, cash, card and aggregator settlements reconciled to the books every day.'], ['layers', 'Multi-outlet consolidation', 'Consistent charts and inter-outlet eliminations across the estate.'], ['percent', 'Service & municipality fees', 'Service charge, municipality and tourism fees identified and accounted separately.'], ['utensils-crossed', 'Food & beverage cost', 'Recipe costing, wastage and prime-cost discipline to protect margin.']],
    related: [['service-bookkeeping', 'Outsourced bookkeeping'], ['service-vat', 'VAT compliance'], ['service-financial-statements', 'Financial statements'], ['service-cfo', 'CFO services']],
  },
  'industry-ecommerce': {
    crumb: 'E-commerce & Retail', eyebrow: 'Industry · E-commerce & retail',
    h1a: 'E-commerce accounting.', h1b: 'Every channel reconciled.', intent: 'Outsourced accounting', cta: 'Talk to us about e-commerce',
    intro: 'Accounting and VAT for UAE online and retail businesses — marketplace and payment-gateway reconciliation, multi-channel revenue and cross-border VAT.',
    glance: [['Sector', 'E-commerce & retail'], ['Reconcile', 'Gateways & marketplaces'], ['Revenue', 'Multi-channel'], ['VAT', 'Place of supply'], ['Watch', 'Returns & chargebacks'], ['Engagement', 'Retained'], ['Pricing', 'Customised to your scope']],
    covers: [['credit-card', 'Bookkeeping & reconciliation', 'Gateway payouts, fees and holdbacks reconciled to orders and to the bank.'], ['file-check', 'VAT for e-commerce', 'Place-of-supply, cross-border and import VAT across your channels.'], ['landmark', 'Corporate Tax', 'Taxable-income computation for online and omni-channel models.'], ['line-chart', 'Modelling & unit economics', 'Contribution and unit-economics models that show what actually makes money.']],
    considerations: [['credit-card', 'Gateway & marketplace reconciliation', 'Stripe, PayTabs, Amazon, Noon and others — fees, payouts and holdbacks tied out.'], ['layers', 'Multi-channel revenue', 'Revenue recognised consistently across website, marketplace and retail.'], ['globe', 'VAT place of supply', 'Domestic, cross-border and imported-goods VAT applied to the right transactions.'], ['undo-2', 'Returns & chargebacks', 'Returns, refunds and chargebacks reflected so revenue and stock stay true.']],
    related: [['service-bookkeeping', 'Outsourced bookkeeping'], ['service-vat', 'VAT compliance'], ['service-corporate-tax', 'Corporate Tax'], ['service-financial-modelling', 'Financial modelling']],
  },
  'industry-manufacturing': {
    crumb: 'Manufacturing', eyebrow: 'Industry · Manufacturing',
    h1a: 'Manufacturing accounting.', h1b: 'Cost to the unit.', intent: 'Outsourced accounting', cta: 'Talk to us about manufacturing',
    intro: 'Accounting and advisory for UAE manufacturers — cost accounting, inventory valuation across raw materials, WIP and finished goods, and fixed-asset discipline.',
    glance: [['Sector', 'Manufacturing'], ['Costing', 'Standard / absorption'], ['Inventory', 'Raw · WIP · finished'], ['Assets', 'Plant & machinery'], ['Output', 'Unit cost'], ['Engagement', 'Retained'], ['Pricing', 'Customised to your scope']],
    covers: [['factory', 'Bookkeeping & cost accounting', 'Job and process costing with overhead allocation you can defend.'], ['boxes', 'Inventory & fixed assets', 'Raw, WIP and finished-goods valuation plus a clean fixed-asset register.'], ['file-check', 'VAT & Corporate Tax', 'Full VAT and Corporate Tax compliance for manufacturing entities.'], ['briefcase', 'Statements & CFO', 'Audit-ready statements and CFO oversight of cost and capacity.']],
    considerations: [['calculator', 'Cost accounting', 'Standard or absorption costing with overhead allocation across cost centres.'], ['boxes', 'Inventory valuation', 'Raw materials, work-in-progress and finished goods valued under IAS 2.'], ['cog', 'Fixed assets & capacity', 'Plant and machinery, depreciation policy and capacity/overhead recovery.'], ['percent', 'VAT & Corporate Tax', 'Input recovery, taxable income and free-zone analysis for manufacturers.']],
    related: [['service-bookkeeping', 'Outsourced bookkeeping'], ['service-fixed-asset-tagging', 'Fixed asset tagging'], ['service-financial-statements', 'Financial statements'], ['service-cfo', 'CFO services']],
  },
};

function IndustrySimplePage({ page, onNav }) {
  const cfg = INDUSTRIES[page];
  if (!cfg) return null;
  const book = () => {
    try {
      if (cfg.intent) sessionStorage.setItem('aa_intent_service', cfg.intent);
      sessionStorage.setItem('aa_scroll_target', 'aa-contact-wizard');
    } catch (e) {}
    onNav('contact');
  };
  return (
    <div>
      <section style={{ background: '#fff', borderBottom: '1px solid var(--aa-rule)', padding: '40px 0 56px' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--aa-steel)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 32 }}>
            <a href={pathForPage('industries')} onClick={(e) => { e.preventDefault(); onNav('industries'); }} style={{ color: 'var(--aa-steel-700)' }}>Industries</a>
            <span>/</span><span style={{ color: 'var(--aa-charcoal)' }}>{cfg.crumb}</span>
          </div>
          <div className="aa-stack-sm" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 64, alignItems: 'end' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 16 }}>{cfg.eyebrow}</div>
              <h1 style={{ fontFamily: 'var(--aa-font-display)', fontWeight: 700, fontSize: 'clamp(44px, 6vw, 72px)', textTransform: 'uppercase', letterSpacing: '0.01em', margin: 0, color: 'var(--aa-charcoal)', lineHeight: 1.0 }}>
                {cfg.h1a}<br />{cfg.h1b}
              </h1>
              <p style={{ marginTop: 28, fontSize: 17, color: 'var(--aa-steel-700)', lineHeight: 1.6, maxWidth: 620 }}>{cfg.intro}</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
                <a className="btn btn--primary" href={pathForPage('contact')} onClick={(e) => { e.preventDefault(); book(); }}>{cfg.cta}<i data-lucide="arrow-right" style={{ width: 16, height: 16 }}></i></a>
                <a className="btn btn--ghost" href="https://wa.me/971565484635" target="_blank" rel="noopener"><i data-lucide="message-circle" style={{ width: 16, height: 16 }}></i>WhatsApp us</a>
              </div>
            </div>
            <aside style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24 }}>
              <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>At a glance</div>
              <dl style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>
                {cfg.glance.map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '11px 0', borderBottom: '1px solid var(--aa-rule)' }}>
                    <dt style={{ color: 'var(--aa-steel)' }}>{k}</dt>
                    <dd style={{ margin: 0, color: 'var(--aa-charcoal)', fontWeight: 600, textAlign: 'right' }}>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--off">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">How we help</div><h2>What we do for {cfg.crumb.toLowerCase()}.</h2></div>
          <div className="aa-stack-sm" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--aa-rule)', background: '#fff' }}>
            {cfg.covers.map(([ic, t, d], i) => (
              <div key={t} style={{ padding: 28, borderRight: i < 3 ? '1px solid var(--aa-rule)' : 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <i data-lucide={ic} style={{ width: 24, height: 24, color: 'var(--aa-cyan-text)' }}></i>
                <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{t}</div>
                <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">Sector considerations</div><h2>What makes {cfg.crumb.toLowerCase()} different.</h2></div>
          <div className="aa-stack-sm" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--aa-rule)', background: '#fff' }}>
            {cfg.considerations.map(([ic, t, d], i) => (
              <div key={t} style={{ padding: 28, borderRight: i < 3 ? '1px solid var(--aa-rule)' : 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <i data-lucide={ic} style={{ width: 24, height: 24, color: 'var(--aa-cyan-text)' }}></i>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{t}</div>
                <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20, display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="eyebrow eyebrow--steel">Related services</span>
            {cfg.related.map(([pg, label]) => (
              <a key={pg} href={pathForPage(pg)} onClick={(e) => { e.preventDefault(); onNav(pg); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>{label} →</a>
            ))}
          </div>
          {window.RelatedReading && <window.RelatedReading page={page} onNav={onNav} />}
          <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 24, fontStyle: 'italic', maxWidth: 720 }}>
            General guidance for {cfg.crumb.toLowerCase()} businesses in the UAE; confirm tax and accounting specifics for your facts against the latest FTA / Ministry of Finance sources, or talk to us.
          </p>
        </div>
      </section>

      {/* FAQ — same single source as the FAQPage JSON-LD (routes.js FAQ_BY_PAGE). */}
      {(window.AARoutes && window.AARoutes.FAQ_BY_PAGE && window.AARoutes.FAQ_BY_PAGE[page] || []).length > 0 && (
        <section className="section section--off">
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="section-head">
              <div className="section-head__eyebrow">FAQ</div>
              <h2>{cfg.crumb} accounting, answered.</h2>
            </div>
            <div style={{ borderTop: '1px solid var(--aa-rule)' }}>
              {window.AARoutes.FAQ_BY_PAGE[page].map((f, i) => (
                <details key={i} style={{ borderBottom: '1px solid var(--aa-rule)', padding: '18px 4px' }}>
                  <summary style={{ cursor: 'pointer', fontSize: 17, fontWeight: 600, color: 'var(--aa-charcoal)', listStyle: 'none', display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                    <span>{f.q}</span>
                    <span style={{ color: 'var(--aa-cyan-text)', flexShrink: 0 }}>+</span>
                  </summary>
                  <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.65, color: 'var(--aa-steel-700)' }}>{f.a}</p>
                </details>
              ))}
            </div>
            <p style={{ marginTop: 16, fontSize: 12.5, color: 'var(--aa-steel)' }}>Rules current as at {(window.AARoutes && window.AARoutes.TAX_RULES_ASOF) || 'August 2026'} — general guidance, not tax advice.</p>
          </div>
        </section>
      )}
    </div>
  );
}

// ---- Emirate location pages -------------------------------------------------
// One page per emirate we serve OUTSIDE Dubai. OWNER RULE (3 Aug 2026: "we are
// not having presence, but we can work"): the firm has ONE office, in Dubai —
// these pages must never imply local branches. The served-from-Dubai line is
// hard-coded in the template below so no config entry can omit it.
const LOCATIONS = {
  'location-abu-dhabi': {
    crumb: 'Abu Dhabi', eyebrow: 'Locations · Abu Dhabi',
    h1a: 'Accounting for Abu Dhabi.', h1b: 'Federal tax, zero distance.', cta: 'Scope your Abu Dhabi engagement', intent: 'UAE Corporate Tax',
    intro: 'Accounting, VAT and Corporate Tax for Abu Dhabi businesses — government suppliers, ADGM entities and KIZAD industrials — run from our Dubai office since 2017. UAE tax is federal: the FTA, EmaraTax and the deadlines are identical in every emirate, so the work travels well; we come on site when the work needs hands.',
    glance: [['Serving', 'Abu Dhabi & all seven emirates'], ['Base', 'Dubai office · on-site visits'], ['Tax authority', 'FTA · EmaraTax (federal)'], ['Focus', 'B2G · ADGM · KIZAD industry'], ['Core work', 'VAT · CT · IFRS financials'], ['On site', 'Stocktakes, tagging, closings'], ['Pricing', 'Customised to your scope']],
    how: [['file-check', 'Federal, not local', 'VAT and Corporate Tax are FTA-administered and identical in every emirate — distance changes nothing.'], ['refresh-cw', 'Remote-first cadence', 'Books, returns and reviews run from Dubai on a set monthly cycle — calls, shared drives and EmaraTax access.'], ['scan-line', 'On site when it matters', 'Stocktakes, fixed-asset verification and tagging, audit-support fieldwork and year-end closings — we travel to the facility.'], ['badge-check', 'Partner-reviewed output', 'Every return, memo and set of financials carries manager review and partner sign-off before it leaves us.']],
    zones: ['Abu Dhabi’s free zones — KIZAD, Abu Dhabi Airport Free Zone and the Free Trade Zone of Khalifa Port among them, with ADGM as its financial free zone — carry real Corporate Tax consequences. The 0% Qualifying Free Zone Person rate demands qualifying income, substance and audited IFRS financial statements; miss a condition and 9% applies. We keep the books, transfer pricing discipline and audit-ready financials that QFZP status assumes.', 'VAT adds a second layer. Abu Dhabi’s industrial designated zones under Cabinet Decision 59 of 2017 (as amended) include the Free Trade Zone of Khalifa Port, Abu Dhabi Airport Free Zone and KIZAD — zones where certain goods movements can fall outside the normal VAT rules, while goods consumed inside a zone are generally taxed (unless used to produce other goods there) and services follow the standard treatment regardless. ADGM is not a designated zone: normal VAT applies there. Getting each flow classified — and evidenced — is the work we do.'],
    demand: [['service-vat', 'VAT compliance', 'Registration at the AED 375,000 threshold, quarterly VAT201s inside the 28-day window, designated-zone flows classified.'], ['service-corporate-tax', 'Corporate Tax', '9% above AED 375,000 taxable income, QFZP positions tested, returns filed on EmaraTax within nine months of year-end.'], ['service-tax-advisory', 'Tax advisory', 'Standing counsel — CT and VAT interplay, free-zone positions, clarifications and e-invoicing readiness for B2G work.'], ['service-financial-statements', 'Financial statements', 'IFRS financial statements for ADGM entities and free zone audits — prepared, referenced and ready for the auditor.']],
    related: [['location-sharjah', 'Sharjah'], ['location-ajman', 'Ajman'], ['location-fujairah', 'Fujairah']],
  },
  'location-sharjah': {
    crumb: 'Sharjah', eyebrow: 'Locations · Sharjah',
    h1a: 'Accounting for Sharjah.', h1b: 'Federal tax, zero distance.', cta: 'Discuss your Sharjah business', intent: 'VAT compliance',
    intro: 'VAT, Corporate Tax, bookkeeping and audit-ready financial statements for Sharjah’s manufacturers, traders and family industrial groups — served from our Dubai office since 2017, on site for stocktakes, asset tagging and closings when the work demands it. UAE tax is federal: the FTA reads Hamriyah exactly as it reads Dubai.',
    glance: [['Serving', 'Sharjah — all zones & mainland'], ['Base', 'Dubai office · on-site visits'], ['Since', '2017 · all seven emirates'], ['Focus', 'Manufacturing & trading'], ['Designated zones', 'Hamriyah · SAIF'], ['Tax regime', 'Federal — FTA & EmaraTax'], ['Pricing', 'Customised to your scope']],
    how: [['refresh-cw', 'Remote-first cycle', 'Books, VAT and CT run from Dubai on a controlled monthly cycle — EmaraTax is the same in every emirate.'], ['scan-line', 'On-site when it matters', 'Stocktakes, fixed-asset counts and audit walkthroughs happen at your Sharjah facility — we travel to you.'], ['badge-check', 'Partner review', 'Every return and set of financials carries manager review and partner sign-off before anything is filed.'], ['messages-square', 'One point of contact', 'A named accountant who knows Hamriyah from mainland — one thread for queries, documents and deadlines.']],
    zones: ['Sharjah’s flagship free zones — Hamriyah Free Zone and Sharjah Airport International Free Zone (SAIF Zone) — are home to the goods-heavy businesses Corporate Tax watches closely. A free zone licence is not a tax outcome: the 0% rate belongs only to a Qualifying Free Zone Person, and QFZP status demands audited IFRS financial statements, adequate substance and qualifying-income discipline. We keep the books to that standard all year, so the position is defensible at filing.', 'Hamriyah and SAIF are also designated zones under Cabinet Decision 59/2017 — which changes VAT on goods, not services. Goods moved between designated zones, brought onto the mainland or consumed inside the zone can each take a different VAT treatment, while services follow the normal rules. For manufacturers moving raw materials and stock daily, that distinction decides real money — we map each flow once, document the treatment, and apply it on every VAT201.'],
    demand: [['service-vat', 'VAT compliance', 'Registration at AED 375,000, quarterly VAT201s and designated-zone goods treatments — documented, filed inside 28 days.'], ['service-bookkeeping', 'Accounting & bookkeeping', 'Monthly books for manufacturers and traders — inventory, WIP and landed cost handled properly, audit-ready all year.'], ['service-corporate-tax', 'Corporate Tax', '9% above AED 375,000, QFZP positions for Hamriyah and SAIF entities, returns filed within nine months on EmaraTax.'], ['service-fixed-asset-tagging', 'Fixed asset tagging', 'Plant and machinery verified and tagged on site at your Sharjah facility — a register your auditor can rely on.']],
    related: [['location-ajman', 'Ajman'], ['location-umm-al-quwain', 'Umm Al Quwain'], ['location-ras-al-khaimah', 'Ras Al Khaimah']],
  },
  'location-ajman': {
    crumb: 'Ajman', eyebrow: 'Locations · Ajman',
    h1a: 'Ajman, served from Dubai.', h1b: 'Same federal rules. Same rigour.', cta: 'Hand over your finance function', intent: 'Outsourced accounting',
    intro: 'Full finance-function support for Ajman’s trading and manufacturing SMEs — bookkeeping, VAT, Corporate Tax and year-end financial statements, run from our Dubai office under the same federal FTA rules that govern every emirate. Partner-reviewed, evidence-led, with on-site visits when the work needs them.',
    glance: [['Coverage', 'Ajman · all seven emirates'], ['Base', 'Dubai office · on-site visits'], ['Scope', 'Books · VAT · CT · statements'], ['Tax regime', 'Federal — FTA & EmaraTax'], ['Free zone', 'Ajman Free Zone (designated)'], ['Cadence', 'Monthly close · quarterly VAT'], ['Pricing', 'Customised to your scope']],
    how: [['book-open', 'One federal rulebook', 'VAT, Corporate Tax and EmaraTax are identical in every emirate — distance changes nothing about compliance.'], ['refresh-cw', 'Remote-first, by design', 'Cloud ledgers, shared workflows and a monthly close cadence — your books run from Dubai without friction.'], ['scan-line', 'On-site when it matters', 'Stocktakes, fixed-asset verification and tagging, audit-support fieldwork, closings — we travel to your Ajman site.'], ['badge-check', 'Partner review', 'Every VAT201, Corporate Tax return and set of financial statements is reviewed and signed off before filing.']],
    zones: ['Ajman Free Zone concentrates much of the emirate’s light manufacturing and trading activity. A free-zone company aiming for the 0% Qualifying Free Zone Person rate carries a discipline the mainland does not: audited IFRS financial statements, qualifying-income analysis, adequate substance and de-minimis monitoring, tested every year. We keep the books to that standard — or tell you plainly when the 9% rate is the simpler, safer answer.', 'Ajman Free Zone is also a designated zone under Cabinet Decision 59/2017 — a status that affects goods, not services. Goods moved into, out of or within the zone, or consumed inside it, can take a different VAT treatment from the mainland depending on the facts, while services follow the normal VAT rules. We classify each flow, keep the movement and customs evidence, and reflect the treatment correctly in your VAT201.'],
    demand: [['service-bookkeeping', 'Bookkeeping & accounting', 'The whole finance function, outsourced — cloud bookkeeping, monthly close and management accounts, run from Dubai.'], ['service-vat', 'VAT compliance', 'Registration, quarterly VAT201s inside the 28-day window, and designated-zone treatments for goods flows.'], ['service-ct-filing', 'Corporate Tax filing', 'The 9% computation, Small Business Relief where it applies, and the return filed on EmaraTax within nine months.'], ['service-financial-statements', 'Financial statements', 'IFRS financial statements that stand up to audit — for banks, licensing and the QFZP audited-accounts condition.']],
    related: [['location-sharjah', 'Sharjah'], ['location-umm-al-quwain', 'Umm Al Quwain'], ['location-ras-al-khaimah', 'Ras Al Khaimah']],
  },
  'location-ras-al-khaimah': {
    crumb: 'Ras Al Khaimah', eyebrow: 'Locations · Ras Al Khaimah',
    h1a: 'Ras Al Khaimah.', h1b: 'Counted, tagged, defensible.', cta: 'Book an on-site asset count', intent: 'Fixed asset tagging',
    intro: 'Fixed asset tagging, VAT and Corporate Tax for Ras Al Khaimah businesses — from RAKEZ manufacturers to quarrying and ceramics operations. We serve RAK from our Dubai office: books, returns and reviews run remotely, and we travel to your facility for the work that belongs on the floor — asset counts, tagging and stocktakes.',
    glance: [['Lead service', 'Fixed asset tagging'], ['Base', 'Dubai office · on-site visits'], ['Serving', 'All seven emirates since 2017'], ['Zones', 'RAKEZ & designated zones'], ['Tax regime', 'Federal — one FTA, one EmaraTax'], ['On the floor', 'Counts · tagging · stocktakes'], ['Pricing', 'Customised to your scope']],
    how: [['scan-line', 'On site when it matters', 'Asset counts, tagging and stocktakes happen at your RAK facility — we schedule visits and come to the floor.'], ['refresh-cw', 'Remote-first cadence', 'Books, VAT201s and CT returns run on a monthly and quarterly rhythm — shared ledgers, no site dependency.'], ['shield', 'Federal tax, one standard', 'VAT and Corporate Tax are federal — the FTA, EmaraTax and every deadline are identical in RAK and Dubai.'], ['badge-check', 'Partner-reviewed output', 'Every return, register and financial statement carries manager review and partner sign-off before release.']],
    zones: ['Most RAK free-zone businesses sit under RAKEZ, and the emirate’s zones include RAK Free Trade Zone, RAK Maritime City and the Al Hamra and Al Ghail industrial zones. A free-zone licence does not settle Corporate Tax: the 0% rate belongs only to Qualifying Free Zone Persons, and QFZP status rests on audited IFRS financial statements, adequate substance and qualifying income — tested activity by activity. For RAKEZ manufacturers, that discipline starts in the ledger.', 'RAK Port Free Zone, RAK Maritime City and the Al Hamra, Al Ghail and Al Hulaila industrial zones are also designated zones under Cabinet Decision 59/2017 as amended — treated as outside the UAE for certain movements of goods. Goods entering, leaving or consumed inside those zones can change VAT treatment; services follow the normal rules. For a manufacturer moving stock between zone, mainland and export, each flow needs its own classification — we map the routes and evidence each treatment.'],
    demand: [['service-fixed-asset-tagging', 'Fixed asset tagging', 'On-site verification and durable tags at your RAK facility — a register tied to the ledger, ready for audit.'], ['service-vat', 'VAT compliance', 'Registration, quarterly VAT201s and designated-zone treatments — classified line by line and filed inside 28 days.'], ['service-corporate-tax', 'Corporate Tax', '9% above AED 375,000, 0% below — computation, QFZP assessment for RAKEZ entities, and filing within nine months.'], ['service-audit-support', 'Audit support', 'Year-end audit preparation for RAK entities — schedules, reconciliations and the FA register your auditor will test.']],
    related: [['location-umm-al-quwain', 'Umm Al Quwain'], ['location-fujairah', 'Fujairah'], ['location-sharjah', 'Sharjah']],
  },
  'location-fujairah': {
    crumb: 'Fujairah', eyebrow: 'Locations · Fujairah',
    h1a: 'Accounting for Fujairah.', h1b: 'Federal tax, zero distance.', cta: 'Scope your Fujairah engagement', intent: 'VAT compliance',
    intro: 'Accounting, VAT and Corporate Tax for Fujairah’s port economy — bunkering, shipping, oil storage and trading — run from our Dubai office, as we have for clients across all seven emirates since 2017. UAE tax is federal: the FTA, EmaraTax and every deadline are identical on the east coast, and partner review travels well.',
    glance: [['Serving', 'Fujairah & the east coast'], ['Base', 'Dubai office · on-site visits'], ['Sectors', 'Port, bunkering, oil, trading'], ['Tax regime', 'Federal — FTA & EmaraTax'], ['Designated zones', 'Fujairah Free Zone · FOIZ'], ['Since', '2017 · all seven emirates'], ['Pricing', 'Customised to your scope']],
    how: [['refresh-cw', 'Remote-first cycle', 'Books, VAT and Corporate Tax run on cloud ledgers and EmaraTax — the monthly rhythm needs no site visit.'], ['scan-line', 'On site when it counts', 'Stocktakes, fixed-asset verification and audit fieldwork — we travel to your Fujairah facility for those.'], ['badge-check', 'Partner review', 'Every return and financial statement is reviewed and signed off by a partner before it is filed or issued.'], ['messages-square', 'One point of contact', 'A named accountant who knows your file — WhatsApp, calls and scheduled reviews replace the office drop-in.']],
    zones: ['Fujairah’s flagship zones are the Fujairah Free Zone beside the port and the Fujairah Oil Industry Zone (FOIZ) behind the east coast’s bunkering and oil-storage trade. Free-zone status does not lighten the books — claiming the 0% Qualifying Free Zone Person rate takes qualifying income, adequate substance, staying inside the de minimis limit and audited IFRS financial statements. That discipline starts in the ledger, not at the return.', 'Both are also designated zones under Cabinet Decision 59/2017 (as amended) — where east-coast VAT turns technical. Certain goods supplied within or between designated zones can fall outside the scope of UAE VAT; the same goods consumed in the zone, or moved to the mainland, are generally taxed normally — services follow the normal rules. For bunkering, storage and trading, the answer turns on each cargo’s movement, so we document the treatment per flow, not per customer.'],
    demand: [['service-vat', 'VAT compliance', 'Designated-zone goods flows, zero-rated exports and the VAT201 inside 28 days — treatment documented per movement.'], ['service-bookkeeping', 'Accounting & bookkeeping', 'IFRS ledgers kept remotely on cloud software — month-end close, management accounts and a file an auditor can follow.'], ['service-audit-support', 'Audit support', 'We are not your statutory auditor — we prepare for one: schedules, reconciliations and evidence, ready for fieldwork.'], ['service-corporate-tax', 'Corporate Tax', '9% above AED 375,000, QFZP positions for zone entities, and the return filed on EmaraTax within nine months.']],
    related: [['location-ras-al-khaimah', 'Ras Al Khaimah'], ['location-sharjah', 'Sharjah'], ['location-abu-dhabi', 'Abu Dhabi']],
  },
  'location-umm-al-quwain': {
    crumb: 'Umm Al Quwain', eyebrow: 'Locations · Umm Al Quwain',
    h1a: 'Umm Al Quwain.', h1b: 'Counted, tagged, compliant.', cta: 'Scope your UAQ engagement', intent: 'Fixed asset tagging',
    intro: 'On-site fixed asset verification and tagging at your Umm Al Quwain facility, with bookkeeping, VAT and Corporate Tax run from our Dubai office. UAE tax is federal — the FTA and EmaraTax work identically in all seven emirates — so distance changes nothing. When the work needs a floor, we travel to it.',
    glance: [['Serving', 'Umm Al Quwain businesses'], ['Base', 'Dubai office · on-site visits'], ['On site', 'Counts, tagging, stocktakes'], ['Free zone', 'UAQ FTZ · designated zone'], ['Tax regime', 'Federal · FTA & EmaraTax'], ['Sectors', 'FTZ SMEs · industry · marine'], ['Pricing', 'Customised to your scope']],
    how: [['scan-line', 'On-site asset tagging', 'We travel to your UAQ facility, count and tag every asset, and deliver a register reconciled to the ledger.'], ['file-spreadsheet', 'Books kept from Dubai', 'Cloud bookkeeping to IFRS — month-end close, management reporting and audit-ready records, all remote.'], ['file-check', 'Federal filings', 'VAT201s inside the 28-day window and the CT return within nine months — filed on EmaraTax, partner-reviewed.'], ['shield', 'QFZP discipline', 'UAQ FTZ entities held to audited IFRS financials and the qualifying-income tests the 0% rate demands.']],
    zones: ['Umm Al Quwain Free Trade Zone — with sites at Ahmed Bin Rashid Port and on Sheikh Mohammed Bin Zayed Road — is the emirate’s free zone and a popular low-cost base for trading and light-industrial SMEs. Incorporating there does not soften Corporate Tax: the 0% Qualifying Free Zone Person rate rests on audited IFRS financial statements, adequate substance and qualifying income, and a licence alone earns none of it. We keep the books and the audit file to that standard.', 'Both UAQ Free Trade Zone sites are designated zones under Cabinet Decision 59/2017 — which changes how VAT reads goods. Qualifying goods moving between designated zones can sit outside UAE VAT, while goods entering the mainland or consumed inside the zone can trigger it; the answer turns on movement and use, line by line. Services follow normal VAT rules regardless of the zone. We document each flow so the VAT201 position survives an FTA query.'],
    demand: [['service-fixed-asset-tagging', 'Fixed asset tagging', 'On-site verification and durable tagging at UAQ facilities — a reconciled register that stands up at audit.'], ['service-bookkeeping', 'Bookkeeping & accounting', 'IFRS books kept remotely on cloud ledgers — month-end close, reporting and records ready for audit and tax.'], ['service-vat', 'VAT compliance', 'Registration, quarterly VAT201s and the designated-zone goods analysis UAQ FTZ trade depends on.'], ['service-ct-filing', 'Corporate Tax filing', 'The 9% computation, Small Business Relief where it applies, and filing on EmaraTax inside nine months.']],
    related: [['location-ajman', 'Ajman'], ['location-ras-al-khaimah', 'Ras Al Khaimah'], ['location-sharjah', 'Sharjah']],
  },
};

function LocationPage({ page, onNav }) {
  const cfg = LOCATIONS[page];
  if (!cfg) return null;
  const book = () => {
    try {
      if (cfg.intent) sessionStorage.setItem('aa_intent_service', cfg.intent);
      sessionStorage.setItem('aa_scroll_target', 'aa-contact-wizard');
    } catch (e) {}
    onNav('contact');
  };
  const AnswerFirst = window.AnswerFirst;
  const RelatedReading = window.RelatedReading;
  return (
    <div>
      <section style={{ background: '#fff', borderBottom: '1px solid var(--aa-rule)', padding: '40px 0 56px' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--aa-steel)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 32 }}>
            <span>Locations</span>
            <span>/</span><span style={{ color: 'var(--aa-charcoal)' }}>{cfg.crumb}</span>
          </div>
          <div className="aa-stack-sm" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 64, alignItems: 'end' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 16 }}>{cfg.eyebrow}</div>
              <h1 style={{ fontFamily: 'var(--aa-font-display)', fontWeight: 700, fontSize: 'clamp(44px, 6vw, 72px)', textTransform: 'uppercase', letterSpacing: '0.01em', margin: 0, color: 'var(--aa-charcoal)', lineHeight: 1.0 }}>
                {cfg.h1a}<br />{cfg.h1b}
              </h1>
              <p style={{ marginTop: 28, fontSize: 17, color: 'var(--aa-steel-700)', lineHeight: 1.6, maxWidth: 620 }}>{cfg.intro}</p>
              {/* Owner's presence rule — hard-coded, not configurable. */}
              <p style={{ marginTop: 14, fontSize: 13.5, fontStyle: 'italic', color: 'var(--aa-steel)', maxWidth: 620 }}>
                We serve {cfg.crumb} from our Dubai office — remote-first, on site when the work needs it. UAE tax is federal: the FTA, EmaraTax and every filing deadline are the same in all seven emirates.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
                <a className="btn btn--primary" href={pathForPage('contact')} onClick={(e) => { e.preventDefault(); book(); }}>{cfg.cta}<i data-lucide="arrow-right" style={{ width: 16, height: 16 }}></i></a>
                <a className="btn btn--ghost" href="https://wa.me/971565484635" target="_blank" rel="noopener"><i data-lucide="message-circle" style={{ width: 16, height: 16 }}></i>WhatsApp us</a>
              </div>
            </div>
            <aside style={{ background: 'var(--aa-surface-off)', border: '1px solid var(--aa-rule)', padding: 24 }}>
              <div className="eyebrow eyebrow--charcoal" style={{ marginBottom: 12 }}>At a glance</div>
              <dl style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>
                {cfg.glance.map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '11px 0', borderBottom: '1px solid var(--aa-rule)' }}>
                    <dt style={{ color: 'var(--aa-steel)' }}>{k}</dt>
                    <dd style={{ margin: 0, color: 'var(--aa-charcoal)', fontWeight: 600, textAlign: 'right' }}>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {AnswerFirst && <AnswerFirst page={page} />}

      <section className="section section--off">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">How the engagement runs</div><h2>How we serve {cfg.crumb}.</h2></div>
          <div className="aa-stack-sm" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--aa-rule)', background: '#fff' }}>
            {cfg.how.map(([ic, t, d], i) => (
              <div key={t} style={{ padding: 28, borderRight: i < 3 ? '1px solid var(--aa-rule)' : 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <i data-lucide={ic} style={{ width: 24, height: 24, color: 'var(--aa-cyan-text)' }}></i>
                <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--aa-charcoal)' }}>{t}</div>
                <div style={{ fontSize: 13, color: 'var(--aa-steel-700)', lineHeight: 1.55 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-head"><div className="section-head__eyebrow">Free zones &amp; VAT</div><h2>{cfg.crumb}&rsquo;s zones, and what they change.</h2></div>
          {cfg.zones.map((p, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--aa-charcoal-800)', margin: i ? '16px 0 0' : 0 }}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section section--off">
        <div className="container">
          <div className="section-head"><div className="section-head__eyebrow">What we&rsquo;re asked for</div><h2>{cfg.crumb} engagements, most often.</h2></div>
          <div style={{ borderTop: '2px solid var(--aa-charcoal)' }}>
            {cfg.demand.map(([pg, label, d]) => (
              <a key={pg + label} className="aa-demand-row" href={pathForPage(pg)} onClick={(e) => { e.preventDefault(); onNav(pg); }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24, padding: '18px 4px', borderBottom: '1px solid var(--aa-rule)', textDecoration: 'none' }}>
                <span style={{ fontSize: 17, fontWeight: 600, color: 'var(--aa-charcoal)', flexShrink: 0 }}>{label}</span>
                <span style={{ fontSize: 14, color: 'var(--aa-steel-700)', textAlign: 'right' }}>{d} <span style={{ color: 'var(--aa-cyan-text)', fontWeight: 600 }}>→</span></span>
              </a>
            ))}
          </div>
          <div className="aa-linkrow" style={{ marginTop: 28, borderTop: '1px solid var(--aa-rule)', paddingTop: 20, display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="eyebrow eyebrow--steel">Nearby</span>
            {cfg.related.map(([pg, label]) => (
              <a key={pg} href={pathForPage(pg)} onClick={(e) => { e.preventDefault(); onNav(pg); }} style={{ color: 'var(--aa-cyan-text)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>{label} →</a>
            ))}
          </div>
          {RelatedReading && <RelatedReading page={page} onNav={onNav} />}
          <p style={{ fontSize: 13, color: 'var(--aa-steel)', marginTop: 24, fontStyle: 'italic', maxWidth: 720 }}>
            General guidance for businesses in {cfg.crumb}; confirm tax specifics for your facts against the latest FTA / Ministry of Finance sources, or talk to us.
          </p>
        </div>
      </section>

      {/* FAQ — same single source as the FAQPage JSON-LD (routes.js FAQ_BY_PAGE). */}
      {(window.AARoutes && window.AARoutes.FAQ_BY_PAGE && window.AARoutes.FAQ_BY_PAGE[page] || []).length > 0 && (
        <section className="section">
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="section-head">
              <div className="section-head__eyebrow">FAQ</div>
              <h2>Working with us from {cfg.crumb}, answered.</h2>
            </div>
            <div style={{ borderTop: '1px solid var(--aa-rule)' }}>
              {window.AARoutes.FAQ_BY_PAGE[page].map((f, i) => (
                <details key={i} style={{ borderBottom: '1px solid var(--aa-rule)', padding: '18px 4px' }}>
                  <summary style={{ cursor: 'pointer', fontSize: 17, fontWeight: 600, color: 'var(--aa-charcoal)', listStyle: 'none', display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                    <span>{f.q}</span>
                    <span style={{ color: 'var(--aa-cyan-text)', flexShrink: 0 }}>+</span>
                  </summary>
                  <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.65, color: 'var(--aa-steel-700)' }}>{f.a}</p>
                </details>
              ))}
            </div>
            <p style={{ marginTop: 16, fontSize: 12.5, color: 'var(--aa-steel)' }}>Rules current as at {(window.AARoutes && window.AARoutes.TAX_RULES_ASOF) || 'August 2026'} — general guidance, not tax advice.</p>
          </div>
        </section>
      )}
    </div>
  );
}

// Surface the article-body helpers so per-article chunks can use them.
// Article bodies are split out of the main bundle by scripts/build.mjs — see
// dist/articles/<slug>.js — so that publishing an article costs every OTHER
// page nothing. These shared pieces stay here: they are a fixed cost that does
// not grow with the archive.
window.AAArt = {
  ART, LEAD, H3,
  artNote, artLink, artInsightLink,
  DeadlinesRoadmap, SBRRoadmap, FiveCornerDiagram, EInvoiceCTA, EInvoiceGuideLinks,
};

Object.assign(window, { IndustriesPage, IndustrySimplePage, AboutPage, InsightsPage, InsightArticlePage, CareersPage, ContactPage, LocationPage });
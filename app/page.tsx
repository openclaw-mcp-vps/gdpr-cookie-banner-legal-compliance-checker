export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Is your cookie banner<br />actually GDPR compliant?
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Paste any URL and get an instant compliance audit. We scan your cookie banner, identify violations, and generate legally-compliant replacement code — ready to ship.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $19/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '🔍', title: 'Deep Scan', desc: 'Puppeteer crawls your live site and inspects real cookie behavior.' },
          { icon: '⚖️', title: 'Legal Analysis', desc: 'AI checks against GDPR Articles 6, 7, and ePrivacy Directive rules.' },
          { icon: '🛠️', title: 'Code Generator', desc: 'Get a drop-in compliant banner snippet for your stack.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited URL scans',
              'Full GDPR violation report',
              'AI-generated compliant banner code',
              'React, Vue & plain HTML output',
              'Email PDF compliance report',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'What counts as a GDPR cookie violation?',
              a: 'Common violations include pre-ticked consent boxes, no reject option, dark patterns that make declining harder than accepting, missing cookie categories, and setting non-essential cookies before consent is given.',
            },
            {
              q: 'How does the code generator work?',
              a: 'After scanning your site, our AI produces a ready-to-use banner component tailored to your tech stack (React, Vue, or vanilla JS) that satisfies GDPR consent requirements out of the box.',
            },
            {
              q: 'Do I need a lawyer to use this?',
              a: 'No. Our tool automates the technical compliance checks. For complex legal questions specific to your business, consulting a lawyer is always wise, but most sites can achieve compliance using our generated code alone.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} GDPR Cookie Checker. Not legal advice.
      </footer>
    </main>
  )
}

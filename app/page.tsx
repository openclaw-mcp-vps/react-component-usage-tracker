export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track Which React Components Are{" "}
          <span className="text-[#58a6ff]">Actually Used</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your React project and instantly discover unused components, import chains, and usage statistics across your entire codebase.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $8/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Features strip */}
      <section className="border-t border-[#21262d] bg-[#161b22]">
        <div className="max-w-4xl mx-auto px-6 py-12 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-2">AST Parsing</div>
            <p className="text-sm text-[#8b949e]">Deep static analysis using abstract syntax trees to accurately detect every import and export.</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-2">Usage Stats</div>
            <p className="text-sm text-[#8b949e]">See exactly how many times each component is used and which files reference it.</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-2">Dead Code</div>
            <p className="text-sm text-[#8b949e]">Identify components that are exported but never imported anywhere in your project.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-8 text-sm">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8">
          <div className="text-4xl font-bold text-white mb-1">$8<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited project uploads</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Full AST-based component analysis</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unused component detection</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Usage frequency reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Export results as JSON/CSV</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How does the component analysis work?</h3>
            <p className="text-sm text-[#8b949e]">We parse your uploaded files using AST (Abstract Syntax Tree) analysis to trace every import, export, and JSX usage. No code is executed — it&apos;s purely static analysis.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Is my source code stored?</h3>
            <p className="text-sm text-[#8b949e]">Uploaded files are processed in memory and discarded immediately after analysis. We never persist your source code to disk or any database.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Which React project types are supported?</h3>
            <p className="text-sm text-[#8b949e]">Any React project using .js, .jsx, .ts, or .tsx files — including Next.js, Create React App, Vite, and custom setups. Both named and default exports are detected.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} React Component Usage Tracker. All rights reserved.
      </footer>
    </main>
  );
}

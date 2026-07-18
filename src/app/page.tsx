// AetherKit — Polished Landing Page
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur border-b border-slate-200 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-slate-900 to-slate-700 rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="text-xl font-bold tracking-tight">AetherKit</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition">Features</a>
            <a href="#pricing" className="hover:text-slate-900 transition">Pricing</a>
            <a href="#" className="hover:text-slate-900 transition">Docs</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900 transition">Sign in</a>
            <a href="#" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition shadow-sm">Get Started</a>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-r from-indigo-100 via-purple-50 to-pink-100 rounded-full blur-3xl opacity-40" />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
            <div className="text-center max-w-3xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white/80 text-xs font-medium text-slate-600 mb-8 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Phase 1 — Live Preview
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
                AI tools for{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  builders
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                AI Chat Gateway with BYOK. AI Resume Builder with PDF export. One platform, one subscription, zero complexity.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-slate-800 transition shadow-lg shadow-slate-900/20"
                >
                  Start Free
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white px-8 py-4 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm"
                >
                  See Features
                </a>
              </div>
            </div>

            {/* Floating preview card */}
            <div className="mt-20 max-w-4xl mx-auto">
              <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-slate-400 font-medium">app.aetherkit.dev</span>
                </div>
                <div className="p-8 bg-gradient-to-br from-slate-50 to-white">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-3">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">Chat</h3>
                      <p className="text-sm text-slate-500">Multi-model AI chat with BYOK</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-3">
                        <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">Resume</h3>
                      <p className="text-sm text-slate-500">Build, AI-polish, export PDF</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center mb-3">
                        <svg className="w-5 h-5 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">BYOK</h3>
                      <p className="text-sm text-slate-500">Encrypted, per-provider keys</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Two products. One platform.
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Built for makers who want AI-power without the complexity.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* Chat Gateway */}
              <div className="group relative rounded-2xl border border-slate-200 bg-white p-8 lg:p-10 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">AI Chat Gateway</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    Access GPT, Claude, Gemini, DeepSeek, and more from a unified interface. Bring your own keys or use platform credits.
                  </p>
                  <ul className="space-y-3">
                    {['Multi-provider model selector', 'Streaming responses', 'BYOK (encrypted at rest)', 'Rate limiting & usage dashboard'].map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Resume Builder */}
              <div className="group relative rounded-2xl border border-slate-200 bg-white p-8 lg:p-10 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">AI Resume Builder</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    Build, polish with AI, and export professional resumes. Three templates, live preview, instant PDF.
                  </p>
                  <ul className="space-y-3">
                    {['Live preview (A4 WYSIWYG)', 'AI bullet point improver', '3 professional templates', 'One-click PDF export'].map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                Simple, transparent pricing
              </h2>
              <p className="text-lg text-slate-600">Start free. Upgrade when you outgrow.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {/* Free */}
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="text-sm font-medium text-slate-500 mb-2">Free</div>
                <div className="text-4xl font-bold text-slate-900 mb-1">$0<span className="text-lg font-normal text-slate-400">/mo</span></div>
                <p className="text-sm text-slate-500 mb-6">For trying things out</p>
                <ul className="space-y-3 mb-8">
                  {['50 chat messages/day', '5 resume AI uses/day', 'Watermarked PDF', 'BYOK support'].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#" className="block w-full text-center border border-slate-300 px-6 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition">Get Started</a>
              </div>

              {/* Chat Pro */}
              <div className="rounded-2xl border-2 border-indigo-500 bg-white p-8 shadow-xl shadow-indigo-500/10 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">Popular</div>
                <div className="text-sm font-medium text-indigo-600 mb-2">Chat Pro</div>
                <div className="text-4xl font-bold text-slate-900 mb-1">$19<span className="text-lg font-normal text-slate-400">/mo</span></div>
                <p className="text-sm text-slate-500 mb-6">For daily AI usage</p>
                <ul className="space-y-3 mb-8">
                  {['1,000 chat messages/day', 'All models (incl paid)', '1M tokens/day', 'Priority support'].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-700">
                      <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#" className="block w-full text-center bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:from-indigo-600 hover:to-purple-600 transition shadow-lg shadow-indigo-500/30">Get Chat Pro</a>
              </div>

              {/* Resume Pro */}
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="text-sm font-medium text-slate-500 mb-2">Resume Pro</div>
                <div className="text-4xl font-bold text-slate-900 mb-1">$9<span className="text-lg font-normal text-slate-400"> once</span></div>
                <p className="text-sm text-slate-500 mb-6">Lifetime access</p>
                <ul className="space-y-3 mb-8">
                  {['Unlimited AI improvements', 'Clean PDF (no watermark)', 'All current & future templates', 'Cloud drafts'].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#" className="block w-full text-center border border-slate-300 px-6 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition">Get Resume Pro</a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">Ready to build?</h2>
            <p className="text-lg text-slate-600 mb-8">No credit card required. Start free today.</p>
            <a href="#" className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-slate-800 transition shadow-lg shadow-slate-900/20">
              Create Free Account
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-slate-900 to-slate-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="font-semibold text-slate-900">AetherKit</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 AetherKit. AI tools for builders.</p>
        </div>
      </footer>
    </div>
  );
}

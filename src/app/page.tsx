// AetherKit — Standalone Landing Page (Netlify-ready)
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-sm border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold">AetherKit</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#chat" className="text-slate-600 hover:text-slate-900 transition-colors">Chat Gateway</a>
            <a href="#resume" className="text-slate-600 hover:text-slate-900 transition-colors">Resume Builder</a>
            <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center space-x-4">
            <a href="#pricing" className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 pt-16">
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
              AI tools for{' '}
              <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                builders
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              AI Chat Gateway with BYOK support. AI Resume Builder with PDF export. One platform, unlimited potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#pricing"
                className="bg-slate-900 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-slate-800 transition-colors"
              >
                Start Building Free
              </a>
              <a
                href="#resume"
                className="border border-slate-300 px-8 py-4 rounded-lg text-lg font-medium hover:bg-slate-50 transition-colors"
              >
                Try Resume Builder
              </a>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Two products, one platform</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Chat Gateway Card */}
              <div id="chat" className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Chat Gateway</h3>
                <p className="text-slate-600 mb-4">
                  Access multiple AI models from one interface. Bring your own API key or use platform credits.
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li>• Multiple model providers</li>
                  <li>• BYOK support</li>
                  <li>• Streaming responses</li>
                  <li>• Rate limiting & usage tracking</li>
                </ul>
              </div>

              {/* Resume Builder Card */}
              <div id="resume" className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Resume Builder</h3>
                <p className="text-slate-600 mb-4">
                  Build, polish, and export professional resumes. AI-powered improvement suggestions included.
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li>• Live preview</li>
                  <li>• AI bullet point improver</li>
                  <li>• PDF export</li>
                  <li>• Multiple templates</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Simple, transparent pricing</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Free */}
              <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
                <h3 className="text-xl font-semibold mb-2">Free</h3>
                <div className="text-4xl font-bold mb-4">$0<span className="text-lg font-normal text-slate-500">/mo</span></div>
                <p className="text-slate-600 mb-6">Get started with both products</p>
                <ul className="space-y-3 text-slate-600 mb-8">
                  <li>• 50 chat messages/day</li>
                  <li>• 5 resume AI uses/day</li>
                  <li>• 3 resume templates</li>
                  <li>• BYOK support</li>
                </ul>
                <a href="#" className="block w-full text-center border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors">
                  Get Started
                </a>
              </div>
              {/* Chat Pro */}
              <div className="bg-white rounded-xl p-8 shadow-sm border-2 border-slate-900 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-full">Popular</div>
                <h3 className="text-xl font-semibold mb-2">Chat Pro</h3>
                <div className="text-4xl font-bold mb-4">$19<span className="text-lg font-normal text-slate-500">/mo</span></div>
                <p className="text-slate-600 mb-6">Unlimited AI chatting</p>
                <ul className="space-y-3 text-slate-600 mb-8">
                  <li>• 1,000 chat messages/day</li>
                  <li>• All models including paid</li>
                  <li>• 1M tokens/day</li>
                  <li>• Priority support</li>
                </ul>
                <a href="#" className="block w-full text-center bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                  Get Chat Pro
                </a>
              </div>
              {/* Resume Pro */}
              <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
                <h3 className="text-xl font-semibold mb-2">Resume Pro</h3>
                <div className="text-4xl font-bold mb-4">$9<span className="text-lg font-normal text-slate-500"> one-time</span></div>
                <p className="text-slate-600 mb-6">Lifetime resume access</p>
                <ul className="space-y-3 text-slate-600 mb-8">
                  <li>• Unlimited AI improvements</li>
                  <li>• Clean PDF export</li>
                  <li>• All templates</li>
                  <li>• Cloud drafts</li>
                </ul>
                <a href="#" className="block w-full text-center border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors">
                  Get Resume Pro
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Coming Soon Notice */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">🚧 Coming Soon</h3>
            <p className="text-yellow-700">
              AetherKit is currently in active development. Sign up for launch updates — Phase 2 (Chat Gateway core) shipping soon.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="font-semibold">AetherKit</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 AetherKit. AI tools for builders.</p>
        </div>
      </footer>
    </div>
  );
}

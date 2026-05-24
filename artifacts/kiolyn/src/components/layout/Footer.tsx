export function Footer() {
  return (
    <footer className="bg-foreground text-white/60 py-20 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <div className="flex items-center mb-6">
              <img
                src={`${import.meta.env.BASE_URL}images/kiolyn-logo.png`}
                alt="Kiolyn"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-sm font-light leading-relaxed max-w-xs">
              The next generation of business management. Built for those who care about craft.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Platform</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Payments</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Operations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Intelligence</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hardware</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Company</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Legal</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-xs">Contact</h4>
            <ul className="space-y-3 text-sm font-light text-white/55">
              <li>Hayward, CA 94541</li>
              <li>
                <a href="tel:+14153352000" className="hover:text-white transition-colors">
                  415 335 2000
                </a>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all duration-300"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all duration-300"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46H16.5V4.5c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.81 1.38-3.81 3.91V10.5H8v3h2.41V21h3.09z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all duration-300"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 11.02 5.001A2.5 2.5 0 014.98 3.5zM3 9.5h4v11H3v-11zM10 9.5h3.8v1.5h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V20.5h-4v-4.9c0-1.17-.02-2.67-1.62-2.67-1.62 0-1.87 1.27-1.87 2.58V20.5h-4v-11z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all duration-300"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>© {new Date().getFullYear()} Chacha POS Inc. All rights reserved.</p>
          <p className="text-white/40">Crafted with care in California.</p>
        </div>
      </div>
    </footer>
  );
}

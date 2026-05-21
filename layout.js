export default function Home() {
  return (
    <div className="min-h-screen bg-sky-100 text-blue-950 font-sans">
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-white rounded-3xl p-3 shadow-xl border-2 border-blue-200 flex items-center justify-center min-w-[150px] min-h-[120px] overflow-hidden">
              <svg width="130" height="90" viewBox="0 0 130 90" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="65" cy="45" rx="60" ry="28" fill="none" stroke="#2563eb" strokeWidth="10" />
                <path d="M38 25 L58 35 L58 68 L38 60 Z" fill="#163d8f" />
                <path d="M92 25 L72 35 L72 68 L92 60 Z" fill="#163d8f" />
                <path d="M65 22 L70 22 L67 80 L63 80 Z" fill="#163d8f" />
              </svg>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Voice4SchoolChoice LLC</h2>
              <p className="text-blue-800 text-sm">
                Educational Consulting & Charter School Development
              </p>
            </div>
          </div>

          <p className="uppercase tracking-[0.3em] text-sm text-blue-800 mb-4">
            North Carolina Charter School Consulting
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Helping visionary leaders launch impactful charter schools in North Carolina.
          </h1>

          <p className="text-lg text-blue-900 leading-relaxed mb-6 max-w-xl">
            Voice4SchoolChoice LLC partners with founders, educators, churches,
            nonprofits, and community leaders to guide the charter school development
            process in North Carolina from vision to approval.
          </p>

          <div className="bg-white border border-blue-200 rounded-2xl p-5 mb-8 shadow-sm max-w-xl">
            <h3 className="text-xl font-bold mb-2 text-blue-950">Founder & CEO</h3>
            <p className="font-semibold text-blue-900 mb-2">Hilda Alston Parlér</p>
            <p className="text-blue-900 leading-relaxed">
              Founder of two charter schools in Wake Forest, North Carolina,
              and experienced Board President dedicated to expanding high-quality
              educational opportunities for families and communities.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:info@voice4schoolchoice.com?subject=Consultation Request"
              className="bg-blue-950 text-sky-100 px-6 py-3 rounded-2xl font-medium hover:opacity-90 transition shadow-lg"
            >
              Book a Consultation
            </a>

            <a
              href="tel:+19193574649"
              className="border border-blue-300 bg-white px-6 py-3 rounded-2xl font-medium hover:bg-sky-50 transition"
            >
              Call 919.357.4649
            </a>
          </div>
        </div>

        <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6">Our Services</h2>

          <div className="space-y-6 text-blue-900">
            <div>
              <h3 className="text-blue-950 font-medium text-lg mb-2">
                Charter School Startup Consulting
              </h3>
              <p>
                Strategic guidance for groups seeking to establish high-quality
                charter schools in North Carolina.
              </p>
            </div>

            <div>
              <h3 className="text-blue-950 font-medium text-lg mb-2">
                Application & Planning Support
              </h3>
              <p>
                Support with governance structure, mission development,
                operational readiness, and planning documents.
              </p>
            </div>

            <div>
              <h3 className="text-blue-950 font-medium text-lg mb-2">
                Community & Board Development
              </h3>
              <p>
                Build strong founding boards, community partnerships,
                and sustainable educational models.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-blue-200 bg-sky-200">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let’s build the future of education together.
          </h2>

          <p className="text-blue-900 text-lg mb-10 max-w-2xl mx-auto">
            Whether you are an educator, church leader, nonprofit organization,
            or community group, Voice4SchoolChoice LLC helps turn your vision
            for a North Carolina charter school into a strategic, actionable plan.
          </p>

          <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-xl max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold mb-6">Book a Consultation</h3>

            <form className="grid gap-4 text-left">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl border border-blue-200"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-2xl border border-blue-200"
              />

              <textarea
                placeholder="Tell us about your charter school vision"
                rows="5"
                className="w-full p-4 rounded-2xl border border-blue-200"
              ></textarea>

              <a
                href="mailto:info@voice4schoolchoice.com?subject=Consultation Request"
                className="bg-blue-950 text-sky-100 text-center px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition"
              >
                Send Consultation Request
              </a>
            </form>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:info@voice4schoolchoice.com"
              className="bg-blue-950 text-sky-100 px-8 py-4 rounded-2xl font-semibold"
            >
              info@voice4schoolchoice.com
            </a>

            <a
              href="mailto:voice4schoolchoice@gmail.com"
              className="border border-blue-300 bg-white px-8 py-4 rounded-2xl font-semibold"
            >
              voice4schoolchoice@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

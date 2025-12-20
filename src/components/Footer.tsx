export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">
            DivineGuardian
          </h3>
          <p className="text-sm leading-relaxed">
            A student support platform designed to strengthen learning,
            parental engagement, and responsible educational development.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-medium mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Careers (Coming Soon)</li>
            <li>Partners</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-medium mb-3">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>Data Responsibility</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center py-6 text-xs">
        © {new Date().getFullYear()} DivineGuardian. All rights reserved.
      </div>
    </footer>
  );
}

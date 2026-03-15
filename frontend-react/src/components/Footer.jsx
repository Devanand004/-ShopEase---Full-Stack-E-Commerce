import React from 'react'
import { Link } from 'react-router-dom'
import { Package, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Github } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <Package className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold text-text-primary tracking-tight">
              Shop<span className="text-primary">Ease</span>
            </span>
          </Link>
          <p className="text-text-secondary text-sm leading-relaxed">
            Your destination for premium electronics and lifestyle gear. We deliver quality products with a seamless shopping experience.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Github].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 bg-slate-50 flex items-center justify-center rounded-xl text-text-secondary hover:bg-primary hover:text-white transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Section 1 */}
        <div>
          <h4 className="text-text-primary font-bold mb-6">Shopping</h4>
          <ul className="space-y-4">
            {['All Products', 'Featured Gear', 'Trending Now', 'New Arrivals'].map((link) => (
              <li key={link}>
                <Link to="/products" className="text-text-secondary text-sm hover:text-primary transition-colors">{link}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Section 2 */}
        <div>
          <h4 className="text-text-primary font-bold mb-6">Company</h4>
          <ul className="space-y-4">
            {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'].map((link) => (
              <li key={link}>
                <a href="#" className="text-text-secondary text-sm hover:text-primary transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h4 className="text-text-primary font-bold mb-6">Stay Updated</h4>
          <p className="text-text-secondary text-sm mb-6">Subscribe to get special offers and first look at new products.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
            />
            <button className="bg-primary text-white p-3 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors">
              <Mail className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-text-secondary text-xs">
          © 2026 ShopEase Inc. All rights reserved.
        </p>
        <div className="flex gap-8">
          <div className="flex items-center gap-2 text-text-secondary text-xs">
            <Phone className="w-3.5 h-3.5" />
            <span>+1 (555) 000-0000</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>San Francisco, CA</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

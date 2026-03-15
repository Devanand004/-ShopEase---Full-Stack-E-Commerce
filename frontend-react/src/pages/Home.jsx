import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, ArrowRight, Zap, ShieldCheck, Truck, RefreshCcw } from 'lucide-react'

const Home = () => {
  const categories = [
    { name: 'Electronics', icon: '🎧', count: '120+ Items', color: 'bg-blue-50 text-blue-600' },
    { name: 'Fashion', icon: '👕', count: '450+ Items', color: 'bg-purple-50 text-purple-600' },
    { name: 'Accessories', icon: '⌚', count: '80+ Items', color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Home Gear', icon: '💡', count: '210+ Items', color: 'bg-orange-50 text-orange-600' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>Spring Sale: Up to 50% Off</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-text-primary mb-6 leading-tight">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Digital Lifestyle</span>
            </h1>
            <p className="text-text-secondary text-lg lg:text-xl mb-10 max-w-lg leading-relaxed">
              Discover the latest in premium electronics, gadgets, and accessories curated for the modern enthusiast.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/products" 
                className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all"
              >
                Shop Collection <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/register" 
                className="bg-white text-text-primary border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all"
              >
                Join Now
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 bg-gradient-to-br from-slate-100 to-white p-4 rounded-3xl shadow-2xl border border-white">
              <img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" 
                alt="Featured Product"
                className="rounded-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 z-20 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <ShoppingBag className="text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-text-secondary text-xs font-bold uppercase tracking-wider">Flash Deal</p>
                  <p className="text-text-primary font-bold text-lg">$199.99 <span className="text-slate-400 line-through text-sm">$349</span></p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $99' },
            { icon: RefreshCcw, title: 'Easy Returns', desc: '30-day return policy' },
            { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure checkout' },
            { icon: Zap, title: 'Express Delivery', desc: 'Within 24-48 hours' },
          ].map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-row gap-4">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-text-primary font-bold">{feature.title}</h4>
                <p className="text-text-secondary text-xs">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-text-primary mb-2">Shop by Category</h2>
              <p className="text-text-secondary">Explore our wide range of premium collections.</p>
            </div>
            <Link to="/products" className="text-primary font-bold flex items-center gap-2 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white border border-slate-100 p-8 rounded-3xl group cursor-pointer hover:shadow-2xl hover:shadow-slate-200 transition-all text-center"
              >
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-4xl mb-6 shadow-inner ${cat.color}`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-1">{cat.name}</h3>
                <p className="text-text-secondary text-sm mb-6">{cat.count}</p>
                <div className="text-primary font-bold text-sm inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] p-12 lg:p-24 relative overflow-hidden shadow-2xl shadow-primary/20">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 text-center lg:text-left grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">Ready to upgrade your tech?</h2>
              <p className="text-white/80 text-lg mb-10 max-w-lg">
                Join 50,000+ happy customers and get access to exclusive deals and early product launches.
              </p>
              <Link 
                to="/register" 
                className="inline-block bg-white text-primary px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-slate-50 transition-all"
              >
                Get Started for Free
              </Link>
            </div>
            <div className="relative hidden lg:block">
              <div className="grid grid-cols-2 gap-4 translate-x-12 rotate-12">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl h-32"></div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl h-32 mt-12"></div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl h-32 -mt-12"></div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl h-32"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

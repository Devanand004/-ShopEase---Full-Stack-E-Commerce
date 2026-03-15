import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, SlidersHorizontal, Star, ShoppingCart, ChevronRight, LayoutGrid, List as ListIcon } from 'lucide-react'

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products'),
          api.get('/admin/categories') // Assuming categories are accessible
        ])
        setProducts(prodRes.data)
        setCategories(catRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || p.category?.name === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) return (
    <div className="pt-32 flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4"
      />
      <p className="text-text-secondary font-medium animate-pulse">Loading premium collection...</p>
    </div>
  )

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-extrabold text-text-primary mb-2">Our Collection</h1>
            <p className="text-text-secondary text-sm">Showing {filteredProducts.length} premium products</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-3 pl-12 shadow-sm focus:ring-2 focus:ring-primary/10 transition-all outline-none"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            </div>
            <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-primary'}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-primary'}`}
              >
                <ListIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0 space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary mb-6 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Categories
              </h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setSelectedCategory('All')}
                  className={`w-full text-left px-4 py-3 rounded-2xl font-medium transition-all flex justify-between items-center group ${selectedCategory === 'All' ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-white hover:bg-slate-100 text-text-secondary border border-slate-100'}`}
                >
                  All Products
                  <ChevronRight className={`w-4 h-4 transition-transform ${selectedCategory === 'All' ? 'translate-x-1' : 'opacity-20 group-hover:opacity-100'}`} />
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`w-full text-left px-4 py-3 rounded-2xl font-medium transition-all flex justify-between items-center group ${selectedCategory === cat.name ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-white hover:bg-slate-100 text-text-secondary border border-slate-100'}`}
                  >
                    {cat.name}
                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedCategory === cat.name ? 'translate-x-1' : 'opacity-20 group-hover:opacity-100'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10">
              <h4 className="font-bold text-primary mb-2">Need Help?</h4>
              <p className="text-xs text-text-secondary mb-4">Our shopping assistants are ready to help you find the best tech.</p>
              <button className="w-full bg-white text-primary text-xs font-bold py-3 rounded-xl border border-primary/20 hover:bg-primary hover:text-white transition-all">
                Contact Support
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode='wait'>
              {filteredProducts.length > 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={viewMode === 'grid' 
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8" 
                    : "flex flex-col gap-6"
                  }
                >
                  {filteredProducts.map(product => (
                    <motion.div 
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ y: -10 }}
                      className={`bg-white rounded-[2rem] overflow-hidden group border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary/10 transition-all ${viewMode === 'list' ? 'flex items-center p-4 gap-6' : ''}`}
                    >
                      <div className={`${viewMode === 'list' ? 'w-48 h-48' : 'h-64'} bg-slate-50 relative overflow-hidden flex-shrink-0`}>
                        <img 
                          src={product.imageUrl || 'https://via.placeholder.com/400'} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="bg-white/90 backdrop-blur-md text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm text-primary uppercase tracking-wider">
                            {product.category?.name || 'General'}
                          </span>
                        </div>
                        <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-slate-400 hover:text-red-500 shadow-sm transition-all opacity-0 group-hover:opacity-100">
                          <Star className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                        <p className="text-text-secondary text-sm mb-6 line-clamp-2 leading-relaxed">{product.description}</p>
                        
                        <div className="mt-auto flex items-center justify-between">
                          <div>
                             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Price</p>
                             <p className="text-2xl font-display font-extrabold text-text-primary">${product.price.toFixed(2)}</p>
                          </div>
                          <Link 
                            to={`/products/${product.id}`}
                            className="bg-primary text-white p-3.5 rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center gap-2 group/btn"
                          >
                            <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                            <span className="hidden sm:inline font-bold text-sm">Details</span>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-[2rem] p-20 text-center border-2 border-dashed border-slate-200"
                >
                  <Search className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-text-primary mb-2">No products found</h3>
                  <p className="text-text-secondary mb-8">Try adjusting your search or category filter to find what you're looking for.</p>
                  <button 
                    onClick={() => {setSearchQuery(''); setSelectedCategory('All')}}
                    className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products

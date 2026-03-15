import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Package, Filter, X, ChevronDown, Image as ImageIcon, Box, Tag, DollarSign, Layers } from 'lucide-react'

const AdminProductManagement = () => {
  const [products, setProducts] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [currentProduct, setCurrentProduct] = useState({ name: '', price: '', description: '', stock: '', category: '', imageUrl: '' })
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await api.get('/products')
      setProducts(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (currentProduct.id) {
        await api.put(`/products/${currentProduct.id}`, currentProduct)
      } else {
        await api.post('/products', currentProduct)
      }
      setShowModal(false)
      fetchProducts()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Confirm product deletion? This action cannot be undone.')) {
      await api.delete(`/products/${id}`)
      fetchProducts()
    }
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-xl shadow-slate-200/50 border border-slate-100">
                 <Package className="w-7 h-7" />
              </div>
              <div>
                 <h2 className="text-3xl font-display font-bold text-text-primary">Inventory Management</h2>
                 <p className="text-text-secondary text-sm">Review, update, and manage your global product catalog</p>
              </div>
           </div>
           <button 
             onClick={() => { setCurrentProduct({ name: '', price: '', description: '', stock: '', category: '', imageUrl: '' }); setShowModal(true); }}
             className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center gap-2"
           >
              <Plus className="w-5 h-5" /> Register Item
           </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white border border-slate-100 p-4 rounded-[2rem] shadow-xl shadow-slate-200/50 mb-10 flex flex-wrap items-center gap-4">
           <div className="flex-1 min-w-[300px] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 uppercase" />
              <input 
                 type="text"
                 placeholder="Search by SKU, name or category..."
                 className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <button className="px-6 py-3 rounded-xl border border-slate-100 text-text-secondary font-bold text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors uppercase tracking-widest">
              <Filter className="w-4 h-4" /> Filters
           </button>
           <div className="h-8 w-px bg-slate-200 hidden md:block" />
           <p className="text-text-secondary text-xs font-bold uppercase tracking-widest px-4">
              Displaying {filteredProducts.length} Results
           </p>
        </div>

        {/* Products Table */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100 text-text-secondary text-[10px] uppercase tracking-[0.2em] font-bold">
                <tr>
                  <th className="px-8 py-6">Product Intelligence</th>
                  <th className="px-8 py-6">Classification</th>
                  <th className="px-8 py-6">Valuation</th>
                  <th className="px-8 py-6">Lifecycle</th>
                  <th className="px-8 py-6 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map(p => (
                    <motion.tr 
                      key={p.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="hover:bg-slate-50/30 transition-colors group"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-slate-100 rounded-2xl overflow-hidden border border-slate-100 p-2 flex-shrink-0 group-hover:scale-105 transition-transform">
                            <img src={p.imageUrl || 'https://via.placeholder.com/100'} className="w-full h-full object-contain" alt="" />
                          </div>
                          <div>
                            <span className="text-text-primary font-bold block mb-1">{p.name}</span>
                            <span className="text-[10px] font-mono font-bold text-slate-400">UID: PRD-{p.id.toString().padStart(4, '0')}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold uppercase tracking-wider">{p.category}</span>
                      </td>
                      <td className="px-8 py-6 text-text-primary font-display font-extrabold text-lg">${p.price.toFixed(2)}</td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-1">
                          <div className={`w-24 h-2 rounded-full bg-slate-100 overflow-hidden`}>
                             <div 
                                className={`h-full ${p.stock < 10 ? 'bg-red-500' : 'bg-primary'}`} 
                                style={{ width: `${Math.min(p.stock, 100)}%` }}
                             />
                          </div>
                          <span className={`text-[10px] font-bold uppercase tracking-widest ${p.stock < 10 ? 'text-red-500' : 'text-slate-400'}`}>
                            {p.stock} units available
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                           <button 
                             onClick={() => { setCurrentProduct(p); setShowModal(true); }}
                             className="p-3 bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                           >
                             <Edit2 className="w-4 h-4" />
                           </button>
                           <button 
                             onClick={() => handleDelete(p.id)}
                             className="p-3 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                           >
                             <Trash2 className="w-4 h-4" />
                           </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {filteredProducts.length === 0 && (
            <div className="p-20 text-center">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                  <Box className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-text-primary mb-2">No matching products</h3>
               <p className="text-text-secondary">Try refining your search or filter parameters</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Redesign */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowModal(false)}
               className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white border border-slate-100 rounded-[3.5rem] w-full max-w-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-12">
                <div className="flex justify-between items-center mb-10">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                         <Box className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-text-primary">
                         {currentProduct.id ? 'Refine Product Settings' : 'New Product Registration'}
                      </h3>
                   </div>
                   <button onClick={() => setShowModal(false)} className="p-3 bg-slate-50 text-slate-400 hover:text-text-primary rounded-2xl transition-all">
                      <X className="w-6 h-6" />
                   </button>
                </div>

                <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] ml-2">Designation Name</label>
                    <div className="relative group">
                       <input 
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                         placeholder="e.g. Quantum X-1 Pro"
                         value={currentProduct.name}
                         onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})}
                         required
                       />
                       <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] ml-2">Hardware Category</label>
                    <div className="relative group">
                       <input 
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                         placeholder="e.g. Components"
                         value={currentProduct.category}
                         onChange={e => setCurrentProduct({...currentProduct, category: e.target.value})}
                         required
                       />
                       <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] ml-2">Acquisition Cost ($)</label>
                    <div className="relative group">
                       <input 
                         type="number" step="0.01"
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                         placeholder="0.00"
                         value={currentProduct.price}
                         onChange={e => setCurrentProduct({...currentProduct, price: e.target.value})}
                         required
                       />
                       <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] ml-2">Inventory Stock</label>
                    <div className="relative group">
                       <input 
                         type="number"
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                         placeholder="0"
                         value={currentProduct.stock}
                         onChange={e => setCurrentProduct({...currentProduct, stock: e.target.value})}
                         required
                       />
                       <Box className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] ml-2">Visual Asset URL</label>
                    <div className="relative group">
                       <input 
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none pl-12"
                         placeholder="https://..."
                         value={currentProduct.imageUrl}
                         onChange={e => setCurrentProduct({...currentProduct, imageUrl: e.target.value})}
                       />
                       <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                    </div>
                  </div>

                  <div className="md:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] ml-2">Product Synthesis (Description)</label>
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-6 py-5 text-text-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none h-40 resize-none"
                      placeholder="Detailed technical specifications and unique value propositions..."
                      value={currentProduct.description}
                      onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})}
                    ></textarea>
                  </div>

                  <div className="md:col-span-2 flex justify-end gap-6 pt-6">
                    <button type="button" onClick={() => setShowModal(false)} className="px-8 py-4 text-text-secondary font-bold hover:text-text-primary transition-colors uppercase tracking-[0.2em] text-[10px]">Abandon</button>
                    <button type="submit" className="bg-primary text-white px-10 py-4 rounded-[2rem] font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
                      Confirm Directive
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AdminProductManagement

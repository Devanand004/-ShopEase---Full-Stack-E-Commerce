import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, Plus, Trash2, Tag, Search, Filter, Activity, ChevronRight, Hash, ShieldAlert } from 'lucide-react'

const AdminCategoryManagement = () => {
  const [categories, setCategories] = useState([])
  const [newCategory, setNewCategory] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories')
      setCategories(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!newCategory.trim()) return
    try {
      await api.post('/categories', { name: newCategory })
      setNewCategory('')
      fetchCategories()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this classification? Impacts all associated product mappings.')) {
      try {
        await api.delete(`/categories/${id}`)
        fetchCategories()
      } catch (err) {
        console.error(err)
      }
    }
  }

  if (loading) return (
    <div className="pt-32 flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4"
      />
    </div>
  )

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-xl shadow-slate-200/50 border border-slate-100">
                 <Layers className="w-7 h-7" />
              </div>
              <div>
                 <h2 className="text-3xl font-display font-bold text-text-primary">Taxonomy Editor</h2>
                 <p className="text-text-secondary text-sm">Refine your store's structural hierarchy and product data groupings</p>
              </div>
           </div>
           <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 border border-emerald-100">
              <Activity className="w-4 h-4" /> Real-time Schema
           </div>
        </div>

        {/* Input Module */}
        <div className="bg-white border border-slate-100 p-8 rounded-[2.5rem] mb-12 shadow-2xl shadow-slate-200/50">
          <form onSubmit={handleAdd} className="flex gap-4">
            <div className="flex-1 relative group">
              <input 
                placeholder="Designate new category (e.g. Virtual Reality)..."
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-text-primary focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none"
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
              />
              <Plus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
            </div>
            <button className="bg-emerald-500 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-1 text-sm">
              Authorize Segment
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.id || idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white border border-slate-100 p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 flex justify-between items-center group hover:border-emerald-200 hover:bg-emerald-50/10 transition-all"
              >
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <Hash className="w-4 h-4" />
                   </div>
                   <div>
                      <span className="text-text-primary font-bold text-lg block">{cat.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hierarchy Level 1</span>
                   </div>
                </div>
                <div className="flex items-center gap-2">
                   <button 
                     onClick={() => handleDelete(cat.id)}
                     className="text-slate-300 hover:text-red-500 p-3 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                   >
                     <Trash2 className="w-5 h-5" />
                   </button>
                   <ChevronRight className="text-slate-200 w-5 h-5 group-hover:text-emerald-500 transition-colors" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {categories.length === 0 && (
          <div className="p-20 text-center bg-white border border-slate-100 rounded-[3rem]">
             <ShieldAlert className="w-12 h-12 text-slate-200 mx-auto mb-4" />
             <p className="text-text-secondary font-medium">Undefined Taxonomy. Please initiate catalog structure.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminCategoryManagement

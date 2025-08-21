import React, { useEffect, useMemo, useState } from 'react'
import { fetchRecipes, searchRecipes } from './api.js'
import RecipeTable from './components/RecipeTable.jsx'
import RecipeDrawer from './components/RecipeDrawer.jsx'

export default function App(){
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(15)
  const [total, setTotal] = useState(0)
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState(null)

  // filters
  const [qTitle, setQTitle] = useState('')
  const [qCuisine, setQCuisine] = useState('')
  const [qRating, setQRating] = useState('') // e.g. ">=4.5"
  const [qTime, setQTime] = useState('')     // e.g. "<=120"
  const [qCalories, setQCalories] = useState('') // e.g. "<=400"

  const filtering = useMemo(()=>{
    return !!(qTitle || qCuisine || qRating || qTime || qCalories)
  }, [qTitle,qCuisine,qRating,qTime,qCalories])

  useEffect(()=>{
    async function load(){
      setLoading(true)
      try{
        if (filtering){
          const { data } = await searchRecipes({
            title: qTitle || undefined,
            cuisine: qCuisine || undefined,
            rating: qRating || undefined,
            total_time: qTime || undefined,
            calories: qCalories || undefined,
          })
          setRows(data)
          setTotal(data.length)
        } else {
          const res = await fetchRecipes(page, limit)
          setRows(res.data)
          setTotal(res.total)
        }
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [page, limit, filtering, qTitle, qCuisine, qRating, qTime, qCalories])

  const maxPage = Math.max(1, Math.ceil(total / limit))

  return (
    <div className="container">
      <h1 style={{marginBottom:16}}>Securin Recipes</h1>

      {/* Filters */}
      <div className="card" style={{marginBottom:16}}>
        <div className="row">
          <input className="input" placeholder="Filter title…" value={qTitle} onChange={e=>{setQTitle(e.target.value); setPage(1)}}/>
          <input className="input" placeholder="Cuisine (exact)" value={qCuisine} onChange={e=>{setQCuisine(e.target.value); setPage(1)}}/>
          <input className="input" placeholder="Rating (e.g. >=4.5)" value={qRating} onChange={e=>{setQRating(e.target.value); setPage(1)}}/>
          <input className="input" placeholder="Total Time (e.g. <=120)" value={qTime} onChange={e=>{setQTime(e.target.value); setPage(1)}}/>
          <input className="input" placeholder="Calories (e.g. <=400)" value={qCalories} onChange={e=>{setQCalories(e.target.value); setPage(1)}}/>
          <button className="btn" onClick={()=>{
            setQTitle(''); setQCuisine(''); setQRating(''); setQTime(''); setQCalories(''); setPage(1)
          }}>Clear</button>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{minHeight: 300}}>
        {loading && <div>Loading…</div>}
        {!loading && rows.length === 0 && (
          <div>No {filtering ? 'results' : 'data'} found</div>
        )}
        {!loading && rows.length > 0 && (
          <RecipeTable rows={rows} onRowClick={setSelected} />
        )}
      </div>

      {/* Pagination (only when not filtering) */}
      {!filtering && (
        <div className="row" style={{justifyContent:'space-between', marginTop:12}}>
          <div className="pagination">
            <button className="btn" disabled={page<=1} onClick={()=>setPage(1)}>{'⏮'}</button>
            <button className="btn" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>{'◀'}</button>
            <div style={{padding:'0 8px'}}>Page {page} / {maxPage}</div>
            <button className="btn" disabled={page>=maxPage} onClick={()=>setPage(p=>p+1)}>{'▶'}</button>
            <button className="btn" disabled={page>=maxPage} onClick={()=>setPage(maxPage)}>{'⏭'}</button>
          </div>
          <div className="row">
            <label>Rows per page&nbsp;</label>
            <select className="select" value={limit} onChange={e=>{setLimit(Number(e.target.value)); setPage(1)}}>
              {[15,20,30,40,50].map(n=> <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* Drawer */}
      <RecipeDrawer recipe={selected} onClose={()=>setSelected(null)} />
    </div>
  )
}

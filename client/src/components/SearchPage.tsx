import React, { useEffect, useMemo, useState } from 'react'
import SearchBox from './SearchBox'
import type { PaneState, SearchResult } from '@/types'


const API_BASE = import.meta.env.VITE_API_BASE || '/api'


async function fetchResults(query: string): Promise<SearchResult[]> {
const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`)
if (!res.ok) throw new Error(`Search failed: ${res.status}`)
const data = await res.json()
const items = Array.isArray(data.items) ? data.items : []
return items.map((it: any) => ({ title: it.title, link: it.link, snippet: it.snippet }))
}


export default function SearchPage({ panes }: { panes: number }) {
const [globalQuery, setGlobalQuery] = useState('')
const [state, setState] = useState<PaneState[]>([{ query: '', loading: false, results: [] }])


// Ensure pane array length matches prop
useEffect(() => {
setState(prev => {
const next = [...prev]
if (panes > prev.length) {
while (next.length < panes) next.push({ query: globalQuery, loading: false, results: [] })
} else if (panes < prev.length) {
next.length = panes
}
return next
})
}, [panes])


const runGlobalSearch = (q: string) => {
setGlobalQuery(q)
setState(prev => prev.map(p => ({ ...p, query: q })))
prevSearchAll(q)
}


const prevSearchAll = async (q: string) => {
setState(prev => prev.map(p => ({ ...p, loading: true, error: undefined })))
try {
const promises = new Array(panes).fill(0).map(() => fetchResults(q))
const results = await Promise.all(promises)
setState(prev => prev.map((p, i) => ({ ...p, loading: false, results: results[i] || [] })))
} catch (e: any) {
setState(prev => prev.map(p => ({ ...p, loading: false, error: e.message })))
}
}


const runPaneSearch = async (i: number, q: string) => {
setState(prev => prev.map((p, idx) => idx === i ? { ...p, query: q, loading: true, error: undefined } : p))
try {
const results = await fetchResults(q)
setState(prev => prev.map((p, idx) => idx === i ? { ...p, loading: false, results } : p))
} catch (e: any) {
setState(prev => prev.map((p, idx) => idx === i ? { ...p, loading: false, error: e.message } : p))
}
}


const overview = useMemo(() => {
const first = state[0]?.results || []
const description = first[0]?.snippet || ''
const features = first.slice(1, 4).map(r => r.snippet)
const links = first.slice(0, 5).map(r => ({ title: r.title, url: r.link }))
return { description, features, links }
}, [state])
}
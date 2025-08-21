import React, { useState } from 'react'
import type { SearchBoxProps } from '@/types'


export default function SearchBox({ placeholder = 'Search the web…', initialValue = '', onSearch }: SearchBoxProps) {
const [q, setQ] = useState(initialValue)


const submit = (e: React.FormEvent) => {
e.preventDefault()
const query = q.trim()
if (query) onSearch(query)
}


return (
<form className="searchbox" onSubmit={submit} role="search">
<input
className="input"
type="text"
value={q}
onChange={e => setQ(e.target.value)}
placeholder={placeholder}
aria-label="Search"
/>
<button className="btn" type="submit">Search</button>
</form>
)
}
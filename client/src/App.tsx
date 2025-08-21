import React, { useState } from 'react'
import Logo from './components/Logo'
import SearchPage from './components/SearchPage'
import SearchNumberModal from './components/SearchNumberModal'


export default function App() {
const [panes, setPanes] = useState<number>(1)
const [modalOpen, setModalOpen] = useState(false)


return (
<div className="app-root">
<header className="app-header">
<Logo />
<button className="btn" onClick={() => setModalOpen(true)}>Panes: {panes}</button>
</header>


<main className="app-main">
<SearchPage panes={panes} />
</main>


<footer className="app-footer">© {new Date().getFullYear()} L.REDDY.IO</footer>


{modalOpen && (
<SearchNumberModal
value={panes}
onChange={(n) => { setPanes(n); setModalOpen(false) }}
onClose={() => setModalOpen(false)}
/>
)}
</div>
)
}
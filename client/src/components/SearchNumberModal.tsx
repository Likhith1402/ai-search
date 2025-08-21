import React from 'react'


export default function SearchNumberModal({ value, onChange, onClose }: { value: number; onChange: (n: number) => void; onClose: () => void }) {
return (
<div className="modal-backdrop" onClick={onClose}>
<div className="modal" onClick={e => e.stopPropagation()}>
<h3 className="modal-title">Select panes</h3>
<div className="pane-grid">
{[1, 2, 3, 4].map(n => (
<button key={n} className={`pane-btn ${n === value ? 'active' : ''}`} onClick={() => onChange(n)}>
{n}
</button>
))}
</div>
<button className="btn secondary" onClick={onClose}>Close</button>
</div>
</div>
)
}
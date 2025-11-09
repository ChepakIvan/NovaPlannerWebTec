export default function Logo() {
  return (
    <div className="row" style={{alignItems:'center', gap:12}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M7 13l3 3 7-7" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
      <strong>NovaReact</strong>
    </div>
  )
}

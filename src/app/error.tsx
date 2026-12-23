'use client'
export default function E({reset}:{reset:()=>void}){return <main className="wrap center"><h1>Algo falhou</h1><p>Não foi possível carregar esta página.</p><button className="btn" onClick={reset}>Tentar de novo</button></main>}

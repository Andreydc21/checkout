import React, { useMemo, useState } from 'react'

const card = {
  background: '#fff',
  borderRadius: 12,
  padding: 16,
  border: '1px solid #e5e7eb'
}

export function App() {
  const [items, setItems] = useState([
    { modulo: 'Facturas emitidas', valor: 0 },
    { modulo: 'Clientes activos', valor: 0 },
    { modulo: 'Productos', valor: 0 },
    { modulo: 'Cuentas por cobrar', valor: '₡0.00' }
  ])

  const totalCards = useMemo(() => items.length, [items])

  return (
    <main style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f3f4f6', minHeight: '100vh' }}>
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
        <h1 style={{ marginBottom: 6 }}>Panel - Facturación CR</h1>
        <p style={{ marginTop: 0, color: '#4b5563' }}>
          Base inicial para web + desktop, con módulos de facturación, clientes y contabilidad.
        </p>

        <div
          style={{
            marginTop: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: 12
          }}
        >
          {items.map((item) => (
            <article key={item.modulo} style={card}>
              <strong>{item.modulo}</strong>
              <p style={{ fontSize: 30, margin: '10px 0 0' }}>{item.valor}</p>
            </article>
          ))}
        </div>

        <section style={{ ...card, marginTop: 16 }}>
          <h2 style={{ marginTop: 0 }}>Siguiente acción sugerida</h2>
          <p>
            Conectar esta UI al endpoint <code>/api/auth/login</code> y a los módulos <code>/api/clients</code>,{' '}
            <code>/api/products</code> y <code>/api/invoices</code>.
          </p>
          <small style={{ color: '#6b7280' }}>Tarjetas en pantalla: {totalCards}</small>
        </section>
      </section>
    </main>
  )
}

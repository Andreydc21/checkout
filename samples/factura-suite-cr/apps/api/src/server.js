import cors from 'cors'
import express from 'express'
import jwt from 'jsonwebtoken'

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me'

const users = [
  { id: 'u1', email: 'admin@demo.cr', password: 'Admin123*', role: 'admin' }
]

const db = {
  clients: [],
  products: [],
  invoices: []
}

function auth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.replace('Bearer ', '')
  if (!token) return res.status(401).json({ message: 'Token requerido' })
  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ message: 'Token inválido' })
  }
}

app.get('/health', (_, res) => res.json({ ok: true, service: 'api' }))

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) return res.status(401).json({ message: 'Credenciales inválidas' })
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
    expiresIn: '8h'
  })
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } })
})

app.get('/api/clients', auth, (_, res) => res.json(db.clients))
app.post('/api/clients', auth, (req, res) => {
  const item = { id: `c_${Date.now()}`, ...req.body }
  db.clients.push(item)
  res.status(201).json(item)
})

app.get('/api/products', auth, (_, res) => res.json(db.products))
app.post('/api/products', auth, (req, res) => {
  const item = { id: `p_${Date.now()}`, ...req.body }
  db.products.push(item)
  res.status(201).json(item)
})

app.get('/api/invoices', auth, (_, res) => res.json(db.invoices))
app.post('/api/invoices', auth, (req, res) => {
  const lineas = req.body.lineas || []
  const subtotal = lineas.reduce((acc, l) => acc + l.cantidad * l.precioUnitario, 0)
  const impuesto = lineas.reduce(
    (acc, l) => acc + l.cantidad * l.precioUnitario * ((l.impuestoPct || 0) / 100),
    0
  )
  const total = subtotal + impuesto

  const item = {
    id: `f_${Date.now()}`,
    clientId: req.body.clientId,
    lineas,
    subtotal,
    impuesto,
    total,
    estadoHacienda: 'pendiente'
  }
  db.invoices.push(item)
  res.status(201).json(item)
})

app.post('/api/fiscal/hacienda/submit', auth, (req, res) => {
  const { invoiceId } = req.body
  const invoice = db.invoices.find((i) => i.id === invoiceId)
  if (!invoice) return res.status(404).json({ message: 'Factura no encontrada' })

  invoice.estadoHacienda = 'aceptado'
  return res.json({
    invoiceId,
    estado: 'aceptado',
    clave: `506${Date.now()}`,
    mensaje: 'Mock Hacienda: comprobante recibido y aceptado'
  })
})

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API running on http://localhost:${PORT}`)
})

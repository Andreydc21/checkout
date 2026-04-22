import express from 'express'
import cors from 'cors'
import crypto from 'crypto'

const app = express()
app.use(cors())
app.use(express.json())

const db = {
  users: [
    {
      id: 'u-1',
      email: 'admin@empresa.cr',
      // demo only; en producción usar Argon2/bcrypt + salt + MFA
      password: 'Admin123*',
      role: 'admin',
      companyName: 'Empresa Demo CR'
    }
  ],
  clients: [],
  products: [],
  invoices: []
}

const sessions = new Map()

function auth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.replace('Bearer ', '')

  if (!token || !sessions.has(token)) {
    return res.status(401).json({error: 'No autorizado'})
  }

  req.user = sessions.get(token)
  next()
}

app.get('/health', (_req, res) => {
  res.json({ok: true, service: 'facturacion-cr-backend'})
})

app.post('/auth/login', (req, res) => {
  const {email, password} = req.body
  const user = db.users.find(u => u.email === email && u.password === password)

  if (!user) {
    return res.status(401).json({error: 'Credenciales inválidas'})
  }

  const token = crypto.randomUUID()
  sessions.set(token, {id: user.id, email: user.email, role: user.role})

  return res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      companyName: user.companyName
    }
  })
})

app.get('/clients', auth, (_req, res) => {
  res.json(db.clients)
})

app.post('/clients', auth, (req, res) => {
  const payload = req.body
  const client = {
    id: `cli-${db.clients.length + 1}`,
    name: payload.name,
    identification: payload.identification,
    email: payload.email,
    phone: payload.phone,
    address: payload.address,
    createdAt: new Date().toISOString()
  }

  db.clients.push(client)
  res.status(201).json(client)
})

app.get('/products', auth, (_req, res) => {
  res.json(db.products)
})

app.post('/products', auth, (req, res) => {
  const payload = req.body
  const product = {
    id: `prd-${db.products.length + 1}`,
    sku: payload.sku,
    name: payload.name,
    unitPrice: Number(payload.unitPrice || 0),
    taxRate: Number(payload.taxRate || 13),
    type: payload.type || 'service',
    createdAt: new Date().toISOString()
  }

  db.products.push(product)
  res.status(201).json(product)
})

app.get('/invoices', auth, (_req, res) => {
  res.json(db.invoices)
})

app.post('/invoices', auth, (req, res) => {
  const payload = req.body

  const subtotal = (payload.items || []).reduce(
    (sum, item) => sum + Number(item.quantity || 0) * Number(item.unitPrice || 0),
    0
  )
  const taxes = (payload.items || []).reduce(
    (sum, item) =>
      sum + Number(item.quantity || 0) * Number(item.unitPrice || 0) * (Number(item.taxRate || 0) / 100),
    0
  )

  const invoice = {
    id: `inv-${db.invoices.length + 1}`,
    clientId: payload.clientId,
    items: payload.items || [],
    subtotal,
    taxes,
    total: subtotal + taxes,
    currency: payload.currency || 'CRC',
    status: 'draft',
    hacienda: {
      status: 'pending',
      trackingId: null,
      response: null
    },
    createdAt: new Date().toISOString()
  }

  db.invoices.push(invoice)
  res.status(201).json(invoice)
})

app.post('/invoices/:id/send-hacienda', auth, (req, res) => {
  const invoice = db.invoices.find(i => i.id === req.params.id)
  if (!invoice) {
    return res.status(404).json({error: 'Factura no encontrada'})
  }

  invoice.status = 'issued'
  invoice.hacienda.status = 'accepted'
  invoice.hacienda.trackingId = `hac-${crypto.randomUUID()}`
  invoice.hacienda.response = {
    acceptedAt: new Date().toISOString(),
    message: 'Simulación de envío exitoso a Hacienda (MVP).'
  }

  return res.json(invoice)
})

const port = process.env.PORT || 4300
app.listen(port, () => {
  console.log(`Facturación CR backend activo en http://localhost:${port}`)
})

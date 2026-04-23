export type Role = 'admin' | 'contador' | 'facturador' | 'consulta'

export interface User {
  id: string
  email: string
  role: Role
}

export interface Client {
  id: string
  nombre: string
  identificacion: string
  email?: string
}

export interface Product {
  id: string
  sku: string
  nombre: string
  precio: number
  impuestoPct: number
}

export interface InvoiceLine {
  productId: string
  cantidad: number
  precioUnitario: number
  impuestoPct: number
}

export interface Invoice {
  id: string
  clientId: string
  lineas: InvoiceLine[]
  subtotal: number
  impuesto: number
  total: number
  estadoHacienda: 'pendiente' | 'aceptado' | 'rechazado'
}

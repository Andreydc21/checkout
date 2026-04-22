const API_URL = 'http://localhost:4300'
let token = ''

const output = document.getElementById('output')

function print(data) {
  output.textContent = JSON.stringify(data, null, 2)
}

document.getElementById('loginForm').addEventListener('submit', async event => {
  event.preventDefault()

  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password})
  })

  const data = await response.json()
  token = data.token || ''
  print(data)
})

document.getElementById('clientForm').addEventListener('submit', async event => {
  event.preventDefault()

  if (!token) {
    print({error: 'Primero debes iniciar sesión'})
    return
  }

  const name = document.getElementById('clientName').value
  const identification = document.getElementById('clientId').value

  const response = await fetch(`${API_URL}/clients`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({name, identification})
  })

  print(await response.json())
})

document.getElementById('loadInvoices').addEventListener('click', async () => {
  if (!token) {
    print({error: 'Primero debes iniciar sesión'})
    return
  }

  const response = await fetch(`${API_URL}/invoices`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  print(await response.json())
})

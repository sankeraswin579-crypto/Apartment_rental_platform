import { useEffect, useMemo, useState, type ReactElement } from 'react'
import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate
} from 'react-router-dom'

import {
  Search,
  LogOut,
  Home,
  Building2,
  Sparkles,
  Loader2
} from 'lucide-react'

import api from './api'
import { useAuth } from './AuthContext'
import type { Property } from './types'


// PROTECTED ROUTES

function Protected({
  children,
  role
}: {
  children: ReactElement
  role?: string
}) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  if (role && user.role !== role) {
    return <Navigate to="/" replace />
  }

  return children
}


// NAVBAR

function Nav() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">

        <Link
          to="/"
          className="font-bold text-xl text-indigo-700 flex gap-2"
        >
          <Home /> RentSpace
        </Link>

        <nav className="flex items-center gap-4 text-sm">

          <Link to="/">Listings</Link>

          {user?.role === 'Landlord' && (
            <Link to="/landlord">Landlord</Link>
          )}

          {user?.role === 'Tenant' && (
            <Link to="/recommended">Recommended</Link>
          )}

          {user ? (
            <>
              <span>{user.name} · {user.role}</span>

              <button
                onClick={logout}
                className="flex gap-1 items-center"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}

        </nav>
      </div>
    </header>
  )
}


// PROPERTY LISTINGS

function Listings() {
  const { user } = useAuth()

  const [items, setItems] = useState<Property[]>([])
  const [query, setQuery] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/api/properties')
      .then(r => setItems(r.data.items))
      .catch(() =>
        setMessage('Could not load listings. Check that the backend is running.')
      )
  }, [])

  const filtered = useMemo(
    () =>
      items.filter(
        p =>
          `${p.city} ${p.area} ${p.title}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (!maxPrice || p.price <= Number(maxPrice))
      ),
    [items, query, maxPrice]
  )

  const request = async (id: string) => {
    try {
      await api.post('/api/requests', {
        property_id: id,
        message: 'I am interested in this apartment.'
      })

      alert('Rental request submitted.')
    } catch (e: any) {
      alert(e.response?.data?.detail || 'Could not submit request')
    }
  }

  return (
    <main className="max-w-6xl mx-auto p-5">

      <div className="mb-6">
        <p className="text-indigo-600 font-semibold">
          Find your next home
        </p>

        <h1 className="text-3xl font-bold mt-1">
          Available apartments
        </h1>

        <p className="text-slate-500 mt-2">
          Browse available rentals and contact landlords.
        </p>
      </div>

      <div className="bg-white rounded-xl border p-4 flex flex-col md:flex-row gap-3 mb-5">

        <label className="flex gap-2 items-center border rounded-lg px-3 flex-1">
          <Search size={18} />

          <input
            className="p-2 outline-none w-full"
            placeholder="Search city, area or title"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>

        <input
          className="border rounded-lg p-2"
          type="number"
          placeholder="Maximum monthly rent"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
        />

      </div>

      <p className="text-sm text-slate-500 mb-3">
        {filtered.length} of {items.length} properties
      </p>

      {message && (
        <p className="text-red-600">{message}</p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {filtered.map(p => (
          <article
            key={p.id}
            className="bg-white border rounded-2xl overflow-hidden shadow-sm"
          >

            <div className="h-28 bg-gradient-to-br from-indigo-100 to-sky-100 flex items-center justify-center text-indigo-500">
              <Building2 size={42} />
            </div>

            <div className="p-5">

              <div className="flex justify-between gap-2">

                <h2 className="font-bold">{p.title}</h2>

                <span className="text-indigo-700 font-bold whitespace-nowrap">
                  ₹{p.price.toLocaleString('en-IN')}
                </span>

              </div>

              <p className="text-sm text-slate-500 mt-1">
                {p.area}, {p.city} · {p.bedrooms} bedroom(s)
              </p>

              <p className="text-sm mt-3 min-h-12">
                {p.description}
              </p>

              {user?.role === 'Tenant' ? (
                <button
                  onClick={() => request(p.id)}
                  className="mt-4 w-full bg-indigo-600 text-white rounded-lg p-2"
                >
                  Request rental
                </button>
              ) : !user ? (
                <p className="mt-4 text-xs text-slate-500">
                  Log in as a tenant to request this property.
                </p>
              ) : (
                <p className="mt-4 text-xs text-slate-500">
                  Landlord accounts cannot request rentals.
                </p>
              )}

            </div>
          </article>
        ))}

      </div>

    </main>
  )
}


// LOGIN

function Login() {
  const { login } = useAuth()
  const nav = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      await login(email, password)
      nav('/')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed')
    }
  }

  return (
    <main className="max-w-md mx-auto p-6 mt-12 bg-white rounded-2xl border">

      <h1 className="text-2xl font-bold mb-5">Login</h1>

      <form onSubmit={submit} className="space-y-3">

        <input
          className="border rounded-lg p-3 w-full"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          className="border rounded-lg p-3 w-full"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button className="bg-indigo-600 text-white rounded-lg p-3 w-full">
          Login
        </button>

      </form>

      {error && (
        <p className="text-red-600 mt-3">{error}</p>
      )}

      <p className="text-sm mt-4">
        No account?{' '}
        <Link className="text-indigo-700" to="/register">
          Register
        </Link>
      </p>

    </main>
  )
}


// REGISTRATION

function Register() {
  const { register } = useAuth()
  const nav = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Tenant'
  })

  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await register(form)
      nav('/')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed')
    }
  }

  return (
    <main className="max-w-md mx-auto p-6 mt-12 bg-white rounded-2xl border">

      <h1 className="text-2xl font-bold mb-5">
        Create account
      </h1>

      <form onSubmit={submit} className="space-y-3">

        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Full name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          className="border rounded-lg p-3 w-full"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          className="border rounded-lg p-3 w-full"
          type="password"
          placeholder="Password (8+ characters)"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
          minLength={8}
        />

        <select
          className="border rounded-lg p-3 w-full"
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
        >
          <option>Tenant</option>
          <option>Landlord</option>
        </select>

        <button className="bg-indigo-600 text-white rounded-lg p-3 w-full">
          Register
        </button>

      </form>

      {error && (
        <p className="text-red-600 mt-3">{error}</p>
      )}

    </main>
  )
}


// LANDLORD DASHBOARD WITH GEMINI AI

function Landlord() {
  const [rows, setRows] = useState<any[]>([])
  const [error, setError] = useState('')

  const [aiLoading, setAiLoading] = useState(false)
  const [aiMessage, setAiMessage] = useState('')
  const [aiSource, setAiSource] = useState('')

  const [form, setForm] = useState({
    title: '',
    description: '',
    city: '',
    area: '',
    price: 15000,
    bedrooms: 2,
    tags: ['apartment']
  })

  // Load rental requests

  const load = () =>
    api.get('/api/requests/my-properties')
      .then(r => setRows(r.data.items))
      .catch(e =>
        setError(e.response?.data?.detail || 'Could not load requests')
      )

  useEffect(() => {
    load()
  }, [])

  // Generate Gemini description

  const generateDescription = async () => {

    if (!form.city.trim() || !form.area.trim()) {
      setAiMessage('Please enter the city and area first.')
      return
    }

    setAiLoading(true)
    setAiMessage('')
    setAiSource('')

    try {

      const response = await api.post('/api/ai/describe', {
        city: form.city,
        area: form.area,
        price: form.price,
        bedrooms: form.bedrooms,
        keywords: form.tags
      })

      const result = response.data

      setForm(current => ({
        ...current,
        description: result.description
      }))

      setAiSource(result.source)

      if (result.source === 'gemini') {
        setAiMessage('Gemini AI description generated successfully!')
      } else {
        setAiMessage(
          'Gemini unavailable. Template description generated instead.'
        )
      }

    } catch (e: any) {

      setAiMessage(
        e.response?.data?.detail ||
        'Unable to generate description. Check backend configuration.'
      )

    } finally {
      setAiLoading(false)
    }
  }

  // Publish property

  const create = async (e: React.FormEvent) => {
    e.preventDefault()

    try {

      await api.post('/api/properties', form)

      alert('Property created successfully!')

      setForm({
        title: '',
        description: '',
        city: '',
        area: '',
        price: 15000,
        bedrooms: 2,
        tags: ['apartment']
      })

      setAiMessage('')
      setAiSource('')

    } catch (e: any) {

      alert(e.response?.data?.detail || 'Create failed')

    }
  }

  // Accept or reject rental request

  const decide = async (id: string, status: string) => {
    try {
      await api.patch(`/api/requests/${id}`, { status })
      load()
    } catch (e: any) {
      alert(e.response?.data?.detail || 'Update failed')
    }
  }

  return (
    <main className="max-w-6xl mx-auto p-5 grid lg:grid-cols-2 gap-6">

      {/* PROPERTY FORM */}

      <section className="bg-white border rounded-2xl p-5">

        <h1 className="text-2xl font-bold mb-4">
          Add a property
        </h1>

        <form onSubmit={create} className="space-y-3">

          <input
            className="border p-2 rounded w-full"
            placeholder="Property title"
            value={form.title}
            onChange={e => setForm({
              ...form,
              title: e.target.value
            })}
            required
          />

          <div className="grid grid-cols-2 gap-2">

            <input
              className="border p-2 rounded"
              placeholder="City"
              value={form.city}
              onChange={e => setForm({
                ...form,
                city: e.target.value
              })}
              required
            />

            <input
              className="border p-2 rounded"
              placeholder="Area"
              value={form.area}
              onChange={e => setForm({
                ...form,
                area: e.target.value
              })}
              required
            />

          </div>

          <div className="grid grid-cols-2 gap-2">

            <input
              className="border p-2 rounded"
              type="number"
              min="1"
              placeholder="Monthly rent"
              value={form.price}
              onChange={e => setForm({
                ...form,
                price: Number(e.target.value)
              })}
              required
            />

            <input
              className="border p-2 rounded"
              type="number"
              min="1"
              placeholder="Bedrooms"
              value={form.bedrooms}
              onChange={e => setForm({
                ...form,
                bedrooms: Number(e.target.value)
              })}
              required
            />

          </div>

          {/* AI DESCRIPTION GENERATOR */}

          <div className="border border-violet-200 rounded-xl p-4 bg-violet-50">

            <div className="flex items-center gap-2 mb-3">

              <Sparkles className="text-violet-600" size={20} />

              <h2 className="font-semibold text-violet-800">
                AI Property Description
              </h2>

            </div>

            <p className="text-sm text-violet-700 mb-3">
              Generate an attractive property description using Google Gemini.
            </p>

            <button
              type="button"
              onClick={generateDescription}
              disabled={aiLoading}
              className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white rounded-lg p-3 w-full flex items-center justify-center gap-2"
            >

              {aiLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Generating description...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Generate AI Description
                </>
              )}

            </button>

            {aiMessage && (
              <div className="mt-3">

                <p className="text-sm text-violet-800">
                  {aiMessage}
                </p>

                {aiSource && (
                  <span className="inline-block mt-2 text-xs bg-white border border-violet-200 rounded-full px-3 py-1 text-violet-700">
                    Source: {aiSource}
                  </span>
                )}

              </div>
            )}

          </div>

          {/* DESCRIPTION PREVIEW */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Property Description
            </label>

            <textarea
              className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Write a property description or generate one using Gemini..."
              value={form.description}
              onChange={e => setForm({
                ...form,
                description: e.target.value
              })}
              rows={6}
              required
            />

          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg p-3 w-full font-semibold"
          >
            Publish listing
          </button>

        </form>

      </section>

      {/* RENTAL REQUESTS */}

      <section className="bg-white border rounded-2xl p-5">

        <h2 className="text-2xl font-bold mb-4">
          Rental requests
        </h2>

        {error && (
          <p className="text-red-600">{error}</p>
        )}

        {rows.length === 0 ? (

          <p className="text-slate-500">
            No requests for your properties yet.
          </p>

        ) : (

          rows.map(r => (
            <div key={r.id} className="border-b py-3">

              <b>{r.property_title}</b>

              <p className="text-sm">
                {r.tenant_name} · {r.status}
              </p>

              <p className="text-sm text-slate-500">
                {r.message}
              </p>

              {r.status === 'Pending' && (

                <div className="flex gap-2 mt-2">

                  <button
                    onClick={() => decide(r.id, 'Accepted')}
                    className="bg-green-600 text-white rounded px-3 py-1"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() => decide(r.id, 'Rejected')}
                    className="bg-rose-600 text-white rounded px-3 py-1"
                  >
                    Reject
                  </button>

                </div>

              )}

            </div>
          ))

        )}

      </section>

    </main>
  )
}


// RECOMMENDED PROPERTIES

function Recommended() {
  const [items, setItems] = useState<Property[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/properties/recommended')
      .then(r => setItems(r.data.items))
      .catch(e =>
        setError(e.response?.data?.detail || 'Unable to load recommendations')
      )
  }, [])

  return (
    <main className="max-w-6xl mx-auto p-5">

      <h1 className="text-2xl font-bold">
        Recommended properties
      </h1>

      <p className="text-sm text-slate-500 mb-5">
        Ranked using accepted-request popularity (cold-start baseline).
      </p>

      {error && <p>{error}</p>}

      <div className="grid md:grid-cols-3 gap-4">

        {items.map(p => (
          <div
            className="bg-white border rounded-xl p-4"
            key={p.id}
          >

            <b>{p.title}</b>

            <p>{p.area}, {p.city}</p>

            <p>₹{p.price.toLocaleString('en-IN')}</p>

          </div>
        ))}

      </div>

    </main>
  )
}


// MAIN APPLICATION

export default function App() {

  return (
    <>
      <Nav />

      <Routes>

        <Route path="/" element={<Listings />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/landlord"
          element={
            <Protected role="Landlord">
              <Landlord />
            </Protected>
          }
        />

        <Route
          path="/recommended"
          element={
            <Protected role="Tenant">
              <Recommended />
            </Protected>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </>
  )
}
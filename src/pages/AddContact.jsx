import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import useGlobalReducer from '../hooks/useGlobalReducer'
import * as contactService from '../services/contactService'

export function AddContact(){
  const { store, dispatch } = useGlobalReducer()
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', address: '' })
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (!id) return
    const load = async () => {
      try {
        const contact = await contactService.getContact(id)
        if (!contact) return
        setForm({
          full_name: contact.name || '',
          email: contact.email || '',
          phone: contact.phone || '',
          address: contact.address || ''
        })
      } catch (err) {
        console.error(err)
        alert('Could not load contact')
      }
    }
    load()
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (id) {
        const updated = await contactService.updateContact(id, form)
        const contact = updated || null
        if (contact) dispatch({ type: 'update_contact', payload: contact })
      } else {
        const created = await contactService.createContact(form)
        const contact = created || null
        if (contact) dispatch({ type: 'add_contact', payload: contact })
      }
      navigate('/contacts')
    } catch (err) {
      console.error(err)
      alert('Could not save contact')
    }
  }

  return (
    <div className="container py-4">
      <h2>{id ? 'Edit Contact' : 'Add Contact'}</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Full name</label>
          <input name="full_name" value={form.full_name} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Address</label>
          <input name="address" value={form.address} onChange={handleChange} className="form-control" />
        </div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  )
}

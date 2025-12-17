import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useGlobalReducer from '../hooks/useGlobalReducer'
import contactService from '../services/contactService'
import defaultAvatar from '../assets/img/rigo-baby.jpg'

// Avatar resolver: prefer contact.photo, fallback to pravatar by id, then packaged default
const avatarFor = (contact) => {
  if (!contact) return defaultAvatar
  if (contact.photo) return contact.photo
  if (contact.id) return `https://i.pravatar.cc/120?u=${contact.id}`
  return defaultAvatar
}

export default function ContactCard({ contact }){
  const { dispatch } = useGlobalReducer()
  const navigate = useNavigate()

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return
    try {
      await contactService.deleteContact(contact.id)
      dispatch({ type: 'delete_contact', payload: contact.id })
    } catch (err) {
      console.error(err)
      alert('Could not delete contact')
    }
  }

  const name = contact?.full_name || contact?.name || `${contact?.first_name || ''} ${contact?.last_name || ''}`.trim()

  return (
    <div className="contact-card">
      <div className="avatar">
        <img src={avatarFor(contact)} alt={name} />
      </div>

      <div className="flex-grow-1">
        <h5 className="contact-name">{name}</h5>
        <div className="contact-meta small">
          {contact?.address && <div className="meta-row"><i className="fa fa-map-marker" /> <span>{contact.address}</span></div>}
          {contact?.phone && <div className="meta-row"><i className="fa fa-phone" /> <span>{contact.phone}</span></div>}
          {contact?.email && <div className="meta-row"><i className="fa fa-envelope" /> <span>{contact.email}</span></div>}
        </div>
      </div>

      <div className="actions">
        <Link to={`/contacts/${contact.id}`} className="text-decoration-none" title="Edit">
          <i className="fa fa-pencil" />
        </Link>
        <button onClick={handleDelete} className="p-0" title="Delete" aria-label="delete contact">
          <i className="fa fa-trash text-danger" />
        </button>
      </div>
    </div>
  )
}

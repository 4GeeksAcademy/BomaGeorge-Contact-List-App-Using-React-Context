import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useGlobalReducer from '../hooks/useGlobalReducer'
import contactService from '../services/contactService'

// simple placeholder avatar generator
const avatarFor = (contact) => {
  if (contact && contact.id) return `https://i.pravatar.cc/80?u=${contact.id}`
  return 'https://i.pravatar.cc/80'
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
    <div className="contact-card d-flex align-items-center">
      <div className="avatar me-4">
        <img src={avatarFor(contact)} alt={name} />
      </div>

      <div className="flex-grow-1">
        <h5 className="mb-1 contact-name">{name}</h5>
        <div className="contact-meta text-muted small">
          {contact?.address && <div className="meta-row"><i className="fa fa-map-marker" /> <span>{contact.address}</span></div>}
          {contact?.phone && <div className="meta-row"><i className="fa fa-phone" /> <span>{contact.phone}</span></div>}
          {contact?.email && <div className="meta-row"><i className="fa fa-envelope" /> <span>{contact.email}</span></div>}
        </div>
      </div>

      <div className="actions d-flex flex-column align-items-center ms-3">
        <Link to={`/contacts/${contact.id}`} className="text-decoration-none text-dark mb-2" title="Edit">
          <i className="fa fa-pencil" />
        </Link>
        <button onClick={handleDelete} className="btn btn-link text-danger p-0" title="Delete">
          <i className="fa fa-trash" />
        </button>
      </div>
    </div>
  )
}

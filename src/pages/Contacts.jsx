import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useGlobalReducer from '../hooks/useGlobalReducer'
import * as contactService from '../services/contactService'
import ContactCard from '../components/ContactCard'

export function Contacts(){
  const { store, dispatch } = useGlobalReducer()

  useEffect(() => {
    const load = async () => {
      dispatch({ type: 'contacts_request' })
      try {
        const data = await contactService.getContacts()
        // API returns array already from our service
        const contacts = Array.isArray(data) ? data : []
        dispatch({ type: 'set_contacts', payload: contacts })
      } catch (err) {
        console.error(err)
        dispatch({ type: 'contacts_error', payload: err.message })
      }
    }
    load()
  }, [dispatch])

  return (
    <div className="contacts-shell py-4">
      <div className="panel container panel-contacts py-4">
        <div className="d-flex justify-content-between align-items-center mb-3 panel-header">
          <h2 className="mb-0">Contacts</h2>
          <Link to="/contacts/new" className="btn btn-success add-btn">Add new contact</Link>
        </div>

        {store.contactsLoading && <p>Loading contacts...</p>}
        {store.contactsError && <div className="alert alert-danger">{store.contactsError}</div>}

        {(!store.contactsLoading && store.contacts?.length === 0) && (
          <p>No contacts yet. Click "Add new contact" to create one.</p>
        )}

        <div className="contacts-list mt-2">
          {store.contacts?.map(contact => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>
    </div>
  )
}

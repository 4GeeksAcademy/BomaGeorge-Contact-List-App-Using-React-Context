export const initialStore = () => {
  return {
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    // Contacts will be managed through the Context and reducer
    contacts: [],
    contactsLoading: false,
    contactsError: null
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_task': {
      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    }

    // Contacts actions
    case 'set_contacts': {
      // payload: array of contacts
      return {
        ...store,
        contacts: Array.isArray(action.payload) ? action.payload : [],
        contactsLoading: false,
        contactsError: null
      }
    }

    case 'add_contact': {
      // payload: single contact object
      const contact = action.payload
      return {
        ...store,
        contacts: [contact, ...store.contacts]
      }
    }

    case 'update_contact': {
      // payload: single contact object with id
      const updated = action.payload
      return {
        ...store,
        contacts: store.contacts.map(c => (String(c.id) === String(updated.id) ? { ...c, ...updated } : c))
      }
    }

    case 'delete_contact': {
      // payload: id
      const id = action.payload
      return {
        ...store,
        contacts: store.contacts.filter(c => String(c.id) !== String(id))
      }
    }

    case 'contacts_request': {
      return {
        ...store,
        contactsLoading: true,
        contactsError: null
      }
    }

    case 'contacts_error': {
      return {
        ...store,
        contactsLoading: false,
        contactsError: action.payload || 'Error'
      }
    }

    default:
      throw Error('Unknown action.');
  }
}

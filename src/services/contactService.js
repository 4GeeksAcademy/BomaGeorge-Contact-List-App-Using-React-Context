const BASE_URL = 'https://playground.4geeks.com/contact';
// Default agenda slug — change this if you have a specific agenda you want to use
const DEFAULT_AGENDA = 'Kevin'

async function handleResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await res.json() : null;
  if (res.ok) return data;
  const error = (data && (data.message || data.error)) || res.statusText || 'Request failed';
  throw new Error(error);
}

export async function getContacts(slug = DEFAULT_AGENDA) {
  const res = await fetch(`${BASE_URL}/agendas/${slug}/contacts`);
  const data = await handleResponse(res);
  // Successful response shape: { contacts: [...] }
  return data?.contacts || [];
}

export async function getContact(id, slug = DEFAULT_AGENDA) {
  // There is no direct GET single contact in the OpenAPI, so fetch agenda contacts and find by id
  const contacts = await getContacts(slug)
  return contacts.find(c => String(c.id) === String(id)) || null
}

function mapToApiContact(contact){
  return {
    name: contact.full_name || contact.name || `${contact.first_name || ''} ${contact.last_name || ''}`.trim(),
    phone: contact.phone || contact.mobile || null,
    email: contact.email || null,
    address: contact.address || null
  }
}

export async function createContact(contact, slug = DEFAULT_AGENDA) {
  const payload = mapToApiContact(contact)
  const res = await fetch(`${BASE_URL}/agendas/${slug}/contacts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await handleResponse(res);
  // returns created contact object
  return data || null
}

export async function updateContact(id, contact, slug = DEFAULT_AGENDA) {
  const payload = mapToApiContact(contact)
  const res = await fetch(`${BASE_URL}/agendas/${slug}/contacts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await handleResponse(res);
  return data || null
}

export async function deleteContact(id, slug = DEFAULT_AGENDA) {
  const res = await fetch(`${BASE_URL}/agendas/${slug}/contacts/${id}`, {
    method: 'DELETE'
  });
  const data = await handleResponse(res);
  return data || null
}

export default {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact
};

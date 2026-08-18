import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:8088";
const URL = `${BASE}/contacts`;

export default {
  getContacts: (params) => axios.get(URL, { params }).then((r) => r.data),
  createContact: (payload) => axios.post(URL, payload).then((r) => r.data),
  updateContact: (id, payload) =>
    axios.put(`${URL}/${id}`, payload).then((r) => r.data),
  deleteContact: (id) => axios.delete(`${URL}/${id}`).then((r) => r.data),
};

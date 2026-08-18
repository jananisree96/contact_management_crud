import React, { useEffect, useState } from "react";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import api from "./api/contacts";

export default function App() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    const load = async (query = {}) => {
        setLoading(true);
        try {
            const res = await api.getContacts(query);
            setContacts(res.data || res);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleCreate = async (data) => {
        await api.createContact(data);
        load();
    };
    const handleUpdate = async (id, data) => {
        await api.updateContact(id, data);
        setSelected(null);
        load();
    };
    const handleDelete = async (id) => {
        await api.deleteContact(id);
        load();
    };

    return (
        <div className="container">
            <header>
                <h1>Contacts</h1>
            </header>
            <main>
                <section className="left">
                    <ContactForm
                        onCreate={handleCreate}
                        onUpdate={handleUpdate}
                        selected={selected}
                        onCancel={() => setSelected(null)}
                    />
                </section>
                <section className="right">
                    <ContactList
                        contacts={contacts}
                        loading={loading}
                        onEdit={(c) => setSelected(c)}
                        onDelete={handleDelete}
                        onRefresh={() => load()}
                    />
                </section>
            </main>
        </div>
    );
}

import React, { useEffect, useState } from "react";

export default function ContactForm({ onCreate, onUpdate, selected, onCancel }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", status: "active" });

    useEffect(() => {
        if (selected) {
            setForm({ ...selected });
        }
    }, [selected]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = (e) => {
        e.preventDefault();
        if (selected && selected._id) {
            onUpdate(selected._id, form);
        } else {
            onCreate(form);
            setForm({ name: "", email: "", phone: "", company: "", status: "active" });
        }
    };

    return (
        <form className="form" onSubmit={submit}>
            <h2>{selected ? "Edit Contact" : "Add Contact"}</h2>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
            <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
            <select name="status" value={form.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
            </select>
            <div className="form-actions">
                <button type="submit">{selected ? "Update" : "Create"}</button>
                {selected && <button type="button" onClick={onCancel}>Cancel</button>}
            </div>
        </form>
    );
}

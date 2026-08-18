import React, { useState } from "react";

export default function ContactList({ contacts = [], loading, onEdit, onDelete, onRefresh }) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const filtered = contacts.filter((c) => {
        if (status && c.status !== status) return false;
        if (!search) return true;
        const s = search.toLowerCase();
        return c.name.toLowerCase().includes(s) || (c.company || "").toLowerCase().includes(s);
    });

    return (
        <div className="list">
            <div className="controls">
                <input
                    placeholder="Search by name or company"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                <button onClick={() => onRefresh()}>Refresh</button>
            </div>

            {loading ? (
                <div className="empty">Loading...</div>
            ) : filtered.length === 0 ? (
                <div className="empty">No contacts found</div>
            ) : (
                <ul>
                    {filtered.map((c) => (
                        <li key={c._id} className="item">
                            <div>
                                <strong>{c.name}</strong>
                                <div className="muted">{c.email} • {c.phone}</div>
                                <div className="muted">{c.company}</div>
                            </div>
                            <div className="actions">
                                <button onClick={() => onEdit(c)}>Edit</button>
                                <button className="danger" onClick={() => onDelete(c._id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

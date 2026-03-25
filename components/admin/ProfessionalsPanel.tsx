'use client';
import React, { useState } from 'react';

interface Professional {
  name: string;
  email: string;
  location: string;
  clinic: string;
  patients: number;
  status: 'Active' | 'Inactive' | 'Suspended';
  lastActive: string;
}

const statusColors: Record<string, string> = {
  Active: '#d1fae5',
  Inactive: '#e5e7eb',
  Suspended: '#fee2e2',
};
const statusTextColors: Record<string, string> = {
  Active: '#059669',
  Inactive: '#6b7280',
  Suspended: '#dc2626',
};

export default function ProfessionalsPanel() {
  const [professionals, setProfessionals] = useState<Professional[]>([
    {
      name: 'Doc McStuffins',
      email: 'doc@doctorssg.com',
      location: 'Lagos, NG',
      clinic: 'Martha Eye Center',
      patients: 249,
      status: 'Active',
      lastActive: '2 hours ago',
    },
    {
      name: 'Dr. Sarah Smith',
      email: 'sarah@healthcare.com',
      location: 'Abuja, NG',
      clinic: 'Central Medical',
      patients: 156,
      status: 'Active',
      lastActive: '1 hour ago',
    },
    {
      name: 'Dr. James Wilson',
      email: 'james@healthcare.com',
      location: 'Lagos, NG',
      clinic: 'City Hospital',
      patients: 203,
      status: 'Inactive',
      lastActive: '5 days ago',
    },
    {
      name: 'Dr. Amara Okafor',
      email: 'amara@healthcare.com',
      location: 'Lagos, NG',
      clinic: 'West End Clinic',
      patients: 178,
      status: 'Active',
      lastActive: '30 minutes ago',
    },
    {
      name: 'Dr. Chioma Nwosu',
      email: 'chioma@healthcare.com',
      location: 'Enugu, NG',
      clinic: 'Rainbow Hospital',
      patients: 92,
      status: 'Suspended',
      lastActive: '2 weeks ago',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [editingPro, setEditingPro] = useState<Professional | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProName, setNewProName] = useState('');
  const [newProEmail, setNewProProEmail] = useState('');
  const [newProClinic, setNewProClinic] = useState('');
  const [newProLocation, setNewProLocation] = useState('');

  const filteredProfessionals = professionals.filter((pro) => {
    const matchesSearch =
      pro.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pro.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pro.clinic.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || pro.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleAddProfessional = () => {
    if (!newProName || !newProEmail || !newProClinic) {
      alert('Please fill in all required fields');
      return;
    }
    const newPro: Professional = {
      name: newProName,
      email: newProEmail,
      location: newProLocation || 'Lagos, NG',
      clinic: newProClinic,
      patients: 0,
      status: 'Active',
      lastActive: 'Just now',
    };
    setProfessionals([...professionals, newPro]);
    setNewProName('');
    setNewProProEmail('');
    setNewProClinic('');
    setNewProLocation('');
    setShowAddModal(false);
  };

  const handleEditProfessional = (pro: Professional) => {
    setEditingPro(pro);
  };

  const handleSaveEdit = () => {
    if (editingPro) {
      setProfessionals(professionals.map((p) => (p.email === editingPro.email ? editingPro : p)));
      setEditingPro(null);
    }
  };

  const handleDeleteProfessional = (email: string) => {
    if (confirm('Are you sure you want to delete this professional?')) {
      setProfessionals(professionals.filter((p) => p.email !== email));
    }
  };

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 16px #0001' }}>
      <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
        <div style={{ flex: 1, background: '#f7faf9', borderRadius: 10, padding: 20 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Total Professionals</div>
          <div style={{ fontWeight: 700, fontSize: 28 }}>{professionals.length}</div>
        </div>
        <div style={{ flex: 1, background: '#f7faf9', borderRadius: 10, padding: 20 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Active</div>
          <div style={{ fontWeight: 700, fontSize: 28 }}>{professionals.filter((p) => p.status === 'Active').length}</div>
        </div>
        <div style={{ flex: 1, background: '#f7faf9', borderRadius: 10, padding: 20 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Total Patients</div>
          <div style={{ fontWeight: 700, fontSize: 28 }}>{professionals.reduce((sum, p) => sum + p.patients, 0)}</div>
        </div>
        <div style={{ flex: 1, background: '#f7faf9', borderRadius: 10, padding: 20 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Suspended</div>
          <div style={{ fontWeight: 700, fontSize: 28 }}>{professionals.filter((p) => p.status === 'Suspended').length}</div>
        </div>
      </div>
      <div style={{ marginBottom: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search by name, email, or clinic..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}
        />
        <button onClick={() => setShowAddModal(true)} style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 18px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>
          + Add Professionals
        </button>
      </div>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        {['All', 'Active', 'Inactive', 'Suspended'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            style={{
              background: filterStatus === status ? '#295c4a' : '#f7faf9',
              color: filterStatus === status ? '#fff' : '#295c4a',
              border: 'none',
              borderRadius: 16,
              padding: '4px 18px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {status}
          </button>
        ))}
      </div>

      {showAddModal && (
        <div style={{ background: '#f7faf9', padding: 20, borderRadius: 8, marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Add New Professional</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
            <input type="text" placeholder="Name" value={newProName} onChange={(e) => setNewProName(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <input type="email" placeholder="Email" value={newProEmail} onChange={(e) => setNewProProEmail(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <input type="text" placeholder="Clinic" value={newProClinic} onChange={(e) => setNewProClinic(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <input type="text" placeholder="Location" value={newProLocation} onChange={(e) => setNewProLocation(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleAddProfessional} style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}>
              Add
            </button>
            <button onClick={() => setShowAddModal(false)} style={{ background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {editingPro && (
        <div style={{ background: '#f7faf9', padding: 20, borderRadius: 8, marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Edit Professional</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
            <input type="text" value={editingPro.name} onChange={(e) => setEditingPro({ ...editingPro, name: e.target.value })} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <input type="email" value={editingPro.email} onChange={(e) => setEditingPro({ ...editingPro, email: e.target.value })} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <select value={editingPro.status} onChange={(e) => setEditingPro({ ...editingPro, status: e.target.value as 'Active' | 'Inactive' | 'Suspended' })} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }}>
              <option>Active</option>
              <option>Inactive</option>
              <option>Suspended</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleSaveEdit} style={{ background: '#295c4a', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}>
              Save
            </button>
            <button onClick={() => setEditingPro(null)} style={{ background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
        <thead>
          <tr style={{ background: '#f7faf9', color: '#374151', textAlign: 'left' }}>
            <th style={{ padding: 10 }}>Professionals</th>
            <th style={{ padding: 10 }}>Contact</th>
            <th style={{ padding: 10 }}>Clinic</th>
            <th style={{ padding: 10 }}>Patients</th>
            <th style={{ padding: 10 }}>Status</th>
            <th style={{ padding: 10 }}>Last Active</th>
            <th style={{ padding: 10 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredProfessionals.map((pro, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: 10, fontWeight: 600 }}>{pro.name}</td>
              <td style={{ padding: 10 }}>
                <div>{pro.email}</div>
                <div style={{ color: '#6b7280', fontSize: 13 }}>{pro.location}</div>
              </td>
              <td style={{ padding: 10 }}>{pro.clinic}</td>
              <td style={{ padding: 10 }}>
                <span style={{ background: '#f7faf9', borderRadius: 8, padding: '2px 10px', fontWeight: 600 }}>{pro.patients}</span>
              </td>
              <td style={{ padding: 10 }}>
                <span style={{ background: statusColors[pro.status], color: statusTextColors[pro.status], borderRadius: 8, padding: '2px 12px', fontWeight: 600, fontSize: 14 }}>
                  {pro.status}
                </span>
              </td>
              <td style={{ padding: 10 }}>{pro.lastActive}</td>
              <td style={{ padding: 10 }}>
                <button onClick={() => handleEditProfessional(pro)} style={{ background: 'none', color: '#295c4a', border: 'none', fontWeight: 600, cursor: 'pointer', marginRight: 12 }}>
                  Edit
                </button>
                <button onClick={() => handleDeleteProfessional(pro.email)} style={{ background: 'none', color: '#ef4444', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

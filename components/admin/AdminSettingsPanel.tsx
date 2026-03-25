'use client';
import React, { useState } from 'react';

interface Admin {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
}

export default function AdminSettingsPanel() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [twoFactor, setTwoFactor] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(false);
  const [admins, setAdmins] = useState<Admin[]>([
    { id: '1', name: 'John Doe', email: 'john.doe@example.com', status: 'Active' },
    { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', status: 'Active' },
    { id: '3', name: 'Mike Johnson', email: 'mike.johnson@example.com', status: 'Active' },
  ]);
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSaveSettings = () => {
    if (newPassword && newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    setSuccessMessage('Settings saved successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleAddAdmin = () => {
    if (!newAdminName || !newAdminEmail) {
      alert('Please fill in all fields');
      return;
    }
    const newAdmin: Admin = {
      id: Date.now().toString(),
      name: newAdminName,
      email: newAdminEmail,
      status: 'Active',
    };
    setAdmins([...admins, newAdmin]);
    setNewAdminName('');
    setNewAdminEmail('');
    setShowAddAdmin(false);
    setSuccessMessage('Admin added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleRemoveAdmin = (id: string) => {
    if (confirm('Are you sure you want to remove this admin?')) {
      setAdmins(admins.filter(admin => admin.id !== id));
    }
  };

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 16px #0001' }}>
      {successMessage && (
        <div style={{ background: '#d1fae5', color: '#059669', padding: 12, borderRadius: 8, marginBottom: 20, fontWeight: 600 }}>
          {successMessage}
        </div>
      )}

      <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Account Settings</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, marginBottom: 32 }}>
        <div>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Full Name</label>
          <input type="text" placeholder="Enter full name" value={fullName} onChange={e => setFullName(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Email Address</label>
          <input type="email" placeholder="Enter email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Phone Number</label>
          <input type="text" placeholder="Enter phone number" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
        </div>
      </div>

      <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Change Password</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, marginBottom: 32 }}>
        <div>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Current Password</label>
          <input type="password" placeholder="Enter current password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>New Password</label>
          <input type="password" placeholder="Enter new password" value={newPassword} onChange={e => setNewPassword(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Confirm Password</label>
          <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
        </div>
      </div>

      <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>Security Settings</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 32 }}>
        <div style={{ background: '#f7faf9', padding: 16, borderRadius: 8 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Two-Factor Authentication</label>
          <div style={{ marginBottom: 12, color: '#6b7280', fontSize: 14 }}>Add an extra layer of security</div>
          <input type="checkbox" checked={twoFactor} onChange={e => setTwoFactor(e.target.checked)} style={{ width: 20, height: 20, cursor: 'pointer' }} />
        </div>
        <div style={{ background: '#f7faf9', padding: 16, borderRadius: 8 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Login Alerts</label>
          <div style={{ marginBottom: 12, color: '#6b7280', fontSize: 14 }}>Get notified of new login attempts</div>
          <input type="checkbox" checked={loginAlerts} onChange={e => setLoginAlerts(e.target.checked)} style={{ width: 20, height: 20, cursor: 'pointer' }} />
        </div>
      </div>

      <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 24 }}>System Settings</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 32 }}>
        <div style={{ background: '#f7faf9', padding: 16, borderRadius: 8 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Two-Factor Authentication</label>
          <div style={{ marginBottom: 12, color: '#6b7280', fontSize: 14 }}>Add an extra layer of security</div>
          <input type="checkbox" style={{ width: 20, height: 20, cursor: 'pointer' }} />
        </div>
        <div style={{ background: '#f7faf9', padding: 16, borderRadius: 8 }}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Login Alerts</label>
          <div style={{ marginBottom: 12, color: '#6b7280', fontSize: 14 }}>Get notified of new login attempts</div>
          <input type="checkbox" style={{ width: 20, height: 20, cursor: 'pointer' }} />
        </div>
      </div>

      <h2 style={{ fontWeight: 700, fontSize: 22, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Other Administrators
        <button onClick={() => setShowAddAdmin(!showAddAdmin)} style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
          + Add Admin
        </button>
      </h2>

      {showAddAdmin && (
        <div style={{ background: '#f7faf9', padding: 16, borderRadius: 8, marginBottom: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <input type="text" placeholder="Admin name" value={newAdminName} onChange={e => setNewAdminName(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <input type="email" placeholder="Admin email" value={newAdminEmail} onChange={e => setNewAdminEmail(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={handleAddAdmin} style={{ flex: 1, background: '#22c55e', color: '#fff', border: 'none', borderRadius: 6, padding: '10px', fontWeight: 600, cursor: 'pointer' }}>
                Add
              </button>
              <button onClick={() => setShowAddAdmin(false)} style={{ flex: 1, background: '#e5e7eb', color: '#374151', border: 'none', borderRadius: 6, padding: '10px', fontWeight: 600, cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div>
        {admins.map((admin) => (
          <div key={admin.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #f1f5f9' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>{admin.name}</div>
              <div style={{ color: '#6b7280', fontSize: 14 }}>{admin.email}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ background: '#d1fae5', color: '#059669', borderRadius: 8, padding: '4px 12px', fontWeight: 600, fontSize: 13 }}>{admin.status}</span>
              <button onClick={() => handleRemoveAdmin(admin.id)} style={{ background: 'none', color: '#ef4444', border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: 18 }}>
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      <button onClick={handleSaveSettings} style={{ background: '#295c4a', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 32px', fontWeight: 600, fontSize: 16, float: 'right', marginTop: 24, cursor: 'pointer' }}>
        Save All Settings
      </button>
    </div>
  );
}

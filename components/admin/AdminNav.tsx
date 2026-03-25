import React from 'react';

const navItems = [
  { label: 'Professionals', value: 'professionals' },
  { label: 'Admin Settings', value: 'admin-settings' },
];

export default function AdminNav({ active, onChange }: { active: string; onChange: (val: string) => void }) {
  return (
    <div style={{ display: 'flex', gap: 16, marginBottom: 32 }}>
      {navItems.map(item => (
        <button
          key={item.value}
          onClick={() => onChange(item.value)}
          style={{
            padding: '8px 24px',
            borderRadius: 20,
            border: 'none',
            background: active === item.value ? '#295c4a' : '#f7faf9',
            color: active === item.value ? '#fff' : '#295c4a',
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
            boxShadow: active === item.value ? '0 2px 8px #0001' : undefined,
            transition: 'all 0.2s',
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

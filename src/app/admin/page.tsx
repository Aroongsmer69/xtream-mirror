'use client';

import { useState, useEffect } from 'react';

const ADMIN_PASS = 'Aroon2014@';

export default function AdminPage() {
  const [inputPass, setInputPass] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [url, setUrl] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (document.cookie.includes('admin_auth=1')) {
      setIsAuth(true);
      fetchConfig();
    }
  }, []);

  const login = () => {
    if (inputPass === ADMIN_PASS) {
      document.cookie = 'admin_auth=1; path=/; max-age=604800; SameSite=Lax';
      setIsAuth(true);
      setInputPass('');
      fetchConfig();
    } else {
      setStatus('Wrong password');
    }
  };

  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/admin/config', {
        headers: { 'x-admin-auth': '1' }  // fallback header
      });
      if (res.ok) {
        const d = await res.json();
        setUrl(d.url || '');
        setUsername(d.username || '');
        setPassword(d.password || '');
      }
    } catch {}
  };

  const saveConfig = async () => {
    if (!url || !username || !password) {
      setStatus('Fill all fields');
      return;
    }

    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-auth': '1'  // fallback header
        },
        body: JSON.stringify({ url, username, password }),
      });

      if (res.ok) {
        setStatus('Saved successfully ✓');
      } else {
        const err = await res.json();
        setStatus(err.error || 'Save failed');
      }
    } catch {
      setStatus('Network or server error');
    }
  };

  if (!isAuth) {
    return (
      <div style={{ maxWidth: '400px', margin: '100px auto', padding: '30px', border: '1px solid #ccc', borderRadius: '10px' }}>
        <h2>Admin Login</h2>
        <input
          type="password"
          value={inputPass}
          onChange={e => setInputPass(e.target.value)}
          placeholder="Enter password"
          style={{ width: '100%', padding: '12px', margin: '15px 0', boxSizing: 'border-box' }}
        />
        <button
          onClick={login}
          style={{ padding: '12px 30px', background: '#444', color: 'white', border: 'none', borderRadius: '6px' }}
        >
          Login
        </button>
        {status && <p style={{ color: 'red', marginTop: '10px' }}>{status}</p>}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '500px', margin: '60px auto', padding: '20px' }}>
      <h1>Change Upstream Settings</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <input
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="http://ip:port"
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Username"
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <input
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          style={{ padding: '10px', fontSize: '16px' }}
        />
        <button
          onClick={saveConfig}
          style={{
            padding: '14px',
            background: '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Save Changes
        </button>
        {status && (
          <p style={{ color: status.includes('✓') ? 'green' : 'red' }}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
}

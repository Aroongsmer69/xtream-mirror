'use client';

import { useState, useEffect } from 'react';

const ADMIN_PASS = 'Aroon2014@';
const SECRET_KEY = 'aroon-secret-fix-2026'; // change this if you want, must match backend if you use it

export default function AdminPage() {
  const [inputPass, setInputPass] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [url, setUrl] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    // Auto-login check via localStorage (persistent in browser)
    if (localStorage.getItem('adminAuthed') === 'true') {
      setIsAuth(true);
      fetchCurrentConfig();
    }
  }, []);

  const login = () => {
    if (inputPass === ADMIN_PASS) {
      localStorage.setItem('adminAuthed', 'true');
      setIsAuth(true);
      setInputPass('');
      fetchCurrentConfig();
    } else {
      setStatus('Wrong password');
    }
  };

  const fetchCurrentConfig = async () => {
    try {
      // Fetch current hardcoded values via a simple API or just display static note
      // For now we show instructions since no DB
      setStatus('Current settings are hardcoded in code. Edit src/lib/configStore.ts to change.');
    } catch {
      setStatus('Could not load current config');
    }
  };

  if (!isAuth) {
    return (
      <div style={{
        maxWidth: '420px',
        margin: '120px auto',
        padding: '40px 30px',
        border: '1px solid #ddd',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        background: '#fff'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '25px' }}>Admin Login</h2>
        <input
          type="password"
          value={inputPass}
          onChange={e => setInputPass(e.target.value)}
          placeholder="Enter password"
          style={{
            width: '100%',
            padding: '14px',
            marginBottom: '20px',
            border: '1px solid #ccc',
            borderRadius: '6px',
            fontSize: '16px'
          }}
        />
        <button
          onClick={login}
          style={{
            width: '100%',
            padding: '14px',
            background: '#333',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
        {status && <p style={{ color: 'red', textAlign: 'center', marginTop: '15px' }}>{status}</p>}
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: '60px auto',
      padding: '30px',
      background: '#f9f9f9',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Admin Control Panel</h1>

      <div style={{
        padding: '20px',
        background: '#fff',
        borderRadius: '10px',
        border: '1px solid #eee',
        marginBottom: '30px'
      }}>
        <h3 style={{ marginTop: 0 }}>Current Upstream Settings</h3>
        <p style={{ wordBreak: 'break-all' }}>
          <strong>URL:</strong> {url || '(not loaded – hardcoded in code)'}
        </p>
        <p><strong>Username:</strong> {username || '(not loaded)'}</p>
        <p><strong>Password:</strong> {password || '(not loaded)'}</p>
      </div>

      <div style={{
        padding: '20px',
        background: '#fff3cd',
        borderRadius: '10px',
        border: '1px solid #ffeeba',
        marginBottom: '30px'
      }}>
        <h3 style={{ marginTop: 0, color: '#856404' }}>Important – No Database Mode</h3>
        <p>This project runs without any database (no Upstash, no KV, no Redis).</p>
        <p><strong>To change upstream server:</strong></p>
        <ol style={{ paddingLeft: '20px', lineHeight: '1.7' }}>
          <li>Go to your GitHub repository</li>
          <li>Open file: <code>src/lib/configStore.ts</code></li>
          <li>Edit the three values inside getUpstreamConfig():</li>
          <li>Commit the change</li>
          <li>Wait 30–90 seconds for Vercel to redeploy</li>
        </ol>
        <p>Changes are live immediately after redeploy. No need to use this save button.</p>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem('adminAuthed');
          setIsAuth(false);
        }}
        style={{
          width: '100%',
          padding: '14px',
          background: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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
    // Instead of cookie, we'll use localStorage or just query param for fetches
    localStorage.setItem('adminSecret', 'true'); // simple flag
    setIsAuth(true);
    fetchConfig();
  } else {
    setStatus('Wrong password');
  }
};

  const fetchConfig = async () => {
    const res = await fetch('/api/admin/config?auth=true');
    if (res.ok) {
      const d = await res.json();
      setUrl(d.url || '');
      setUsername(d.username || '');
      setPassword(d.password || '');
    }
  };

  const saveConfig = async () => {
    const res = await fetch('/api/admin/config?auth=true', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, username, password }),
    });
    setStatus(res.ok ? 'Saved ✓' : 'Error');
  };

  if (!isAuth) {
    return (
      <div style={{maxWidth:'400px', margin:'100px auto', padding:'30px', border:'1px solid #ccc', borderRadius:'10px'}}>
        <h2>Admin Login</h2>
        <input type="password" value={inputPass} onChange={e => setInputPass(e.target.value)} placeholder="Password" style={{width:'100%', padding:'12px', margin:'15px 0'}} />
        <button onClick={login} style={{padding:'12px 30px', background:'#444', color:'white', border:'none'}}>Login</button>
        {status && <p style={{color:'red'}}>{status}</p>}
      </div>
    );
  }

  return (
    <div style={{maxWidth:'500px', margin:'60px auto', padding:'20px'}}>
      <h1>Change Upstream</h1>
      <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="http://ip:port" style={{display:'block', width:'100%', padding:'10px', margin:'10px 0'}} />
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" style={{display:'block', width:'100%', padding:'10px', margin:'10px 0'}} />
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{display:'block', width:'100%', padding:'10px', margin:'10px 0'}} />
      <button onClick={saveConfig} style={{padding:'14px', background:'#0066cc', color:'white', border:'none', width:'100%', borderRadius:'6px'}}>Save</button>
      {status && <p style={{color: status.includes('✓') ? 'green' : 'red'}}>{status}</p>}
    </div>
  );
}

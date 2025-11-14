import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme);
  },[theme]);

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div style={{padding:20}}>
      <h2>Theme Toggle</h2>
      <button onClick={toggle}>Toggle Theme</button>
      <p>Current: {theme}</p>
    </div>
  );
}

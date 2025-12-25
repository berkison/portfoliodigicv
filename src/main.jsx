import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // <--- İŞTE BU SATIR! Bu yoksa Tailwind çalışmaz.
import { Buffer } from 'buffer';
window.Buffer = Buffer;

ReactDOM.createRoot(document.getElementById('root')).render(  
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
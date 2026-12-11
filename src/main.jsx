import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Digital Copyright Signature (mitraxcon | github.com/kanggawe)
window.__COPYRIGHT_SIGNATURE__ = atob("Q29weXJpZ2h0IChjKSAyMDI2IG1pdHJheGNvbiB8IGdpdGh1Yi5jb20va2FuZ2dhd2U=");
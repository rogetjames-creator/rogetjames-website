import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "./utils/countVisit";
import App from './App.jsx'
import { mountFaq } from "./utils/faqBlock";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// FAQ panel, opened by the FAQ button in Contact — words live in src/data/faq.js (shared with Jai).
mountFaq("home");

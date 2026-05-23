import React from 'react'; // ✅ Add this at the very top
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import EmailSender from './Components/EmailSender.jsx'; // ✅ Ensure correct path
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";



createRoot(document.getElementById('root')).render(
  <StrictMode>
        <Toaster position="top-center" />
    <EmailSender />

  </StrictMode>,
);

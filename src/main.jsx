import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId='897917752532-94pcpq2qikmvovllkts3qqqg59fn4r7k.apps.googleusercontent.com'><App /></GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

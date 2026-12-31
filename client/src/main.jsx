import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/auth.Context.jsx'
import SocketProvider from './context/Socket.context.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <SocketProvider>

    
      
   
    <App />
      </SocketProvider>
    
    </AuthProvider>
  </StrictMode>
  ,
)

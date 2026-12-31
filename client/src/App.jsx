import React from 'react'
import { createBrowserRouter,RouterProvider} from 'react-router'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import ChatPage from './pages/ChatPage'
import LandingPage from './pages/LandingPage'
import { Navigate } from 'react-router'
const App = () => {
  
  const router=createBrowserRouter(
    [
      {path:'/',
        element:<LandingPage></LandingPage>
      },
      {path:'/login',
        element:<Login></Login>
      },
      {path:"/register",
      element:<Register></Register>
      },
      {path:'/chats',
        element:<ProtectedRoute>
          <ChatPage></ChatPage>
          </ProtectedRoute>
      },
      {path:"*",
      element:<Navigate to="/" replace ></Navigate>
      },
    ]
  )
  return (
  

      <RouterProvider router={router}>   </RouterProvider>
    
  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Main from './Components/Main.jsx'
import Phones from './Components/Phones.jsx'
import Phone from './Components/Phone.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Main,
    children: [
      {
        path: "/phones",
        Component: Phones,
        loader: () => fetch('http://localhost:2424/phones')
      },
      {
        path: "/phones/:id",
        Component: Phone,
        loader: ({params})=>fetch(`http://localhost:2424/phones/${params.id}`)
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

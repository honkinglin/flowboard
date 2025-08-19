import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

const router = createBrowserRouter([
  {
    path: '*',
    element: <App />,
  },
])

const root = ReactDOM.createRoot(document.getElementById('root')!)

// Only enable StrictMode in development
if (import.meta.env.DEV) {
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  )
} else {
  root.render(
    <RouterProvider router={router} />
  )
}
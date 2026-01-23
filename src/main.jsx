import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CreateTrip from './create-trip/index.jsx'
import Header from './components/custom/header.jsx'
import TripProvider from './context/TripContext'
import { Toaster } from './components/ui/sonner'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/CreateTrip",
    element: <CreateTrip/>,
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TripProvider>
      <Toaster />
      <Header />
      <RouterProvider router={router} />
    </TripProvider>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Leccion } from './lecciones/02-primer_componente/Leccion.jsx'
import { Practica } from './lecciones/02-primer_componente/Practica.jsx'
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Practica/>
  </StrictMode>,
)

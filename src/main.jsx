import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { Leccion } from './Lecciones/02-primer_componente/Leccion.jsx'
// import { Practica } from './lecciones/02-primer_componente/Practica.jsx'
//import { Leccion } from './Lecciones/03-jsx_variables/Leccion.jsx'
// import { Leccion } from './Lecciones/04-estilos/Leccion.jsx'
import Formulario from './Lecciones/Formularios/Formulario.jsx'
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Formulario/>
  </StrictMode>,
)

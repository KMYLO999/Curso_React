import estilos from './estilos.module.css'

const estiloDestacado = {
    fontSize: '1.5rem',
    textTransform: 'uppercase'
}

export const Leccion =()=>{
    return (
        <>
        <h1>Estilos</h1>

        <h2>1. Archivo CSS (Recomendado)</h2>
        <p className={estilos.tarjeta}>Estilo desde un Archivo</p>
        
        <h2>2. Estilos en Linea</h2>
        <p style={{color:'orange'}}>Estilo en Linea</p>

        <h2>3. En un objeto</h2>
        <p style={estiloDestacado}>Estilo desde un Objeto</p>
        </>
    )
}
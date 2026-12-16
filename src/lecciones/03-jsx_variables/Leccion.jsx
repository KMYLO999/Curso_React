// Mostrar variables de distintos tipos de JSX

const texto = "Esto es una cadena de texto";
const numero = 12345;
const arreglo = ["uno", "dos", "tres"];
const booleano = true;
const sumar = () => 2 + 2;
const objeto = { nombre: "Juan", edad: 30 };
const fecha = new Date();

export const Leccion = () => {
// <> </> es un fragmento: agrupa varios elementos sin crear un <div> de más.
    return (
        <>
            <h1>JSX y Variables</h1>
            
            {/* Entre llaves se escribe JavaScript */}
            <h2>Texto</h2>
            <p>{texto}</p>

            <h2>Número</h2>
            <p>{numero}</p>

            <h2>Arreglos o Arrays (se muestran sus elementos seguidos)</h2>
            <p>{arreglo}</p>

            <h2>Booleano (No se ve nada)</h2>
            <p data-testid="booleano">{booleano}</p>

            <h2>Resultado de una función</h2>
            <p data-testid="suma">{sumar()}</p>

            <h2>Objeto (Hay que convertirlo en texto)</h2>
            <p data-testid="objeto">{JSON.stringify(objeto)}</p>

            <h2>Fecha</h2>
            <p>{fecha.toLocaleDateString("es-CO")}</p>
        </>
    )
}
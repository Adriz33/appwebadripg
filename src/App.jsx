import Alerta from "./components/ui/Alerta";
import {useState} from "react";
import Boton from "./components/ui/Boton";

function App() {

  const [mostrarAlerta, setMostrarAlerta] = useState(true);

  const lanzarAlerta = () => {
    setMostrarAlerta(true);
    setTimeout(() => {
      setMostrarAlerta(false);
    }, 1000);
  };

  return (
    <div className="p-6 text-gray-500">
      <h1 className="text-2xl font-bold m-2">App Web</h1>
      <Boton onClick={lanzarAlerta} variant="success" size="m">Descargar PDF</Boton>
      <Boton onClick={()=> {alert("El PDF está limpio.");}} variant="warning" size="m">Escanear PDF</Boton>
      <Boton onClick={()=> {alert("El archivo ha sido eliminado.");}} variant="error" size="m">Eliminar Archivo</Boton>

      {mostrarAlerta && <Alerta variant="success" titulo="Éxito" size="m" icon="check">¡Descarga completada!</Alerta>}
      
     
      
    </div>
  );
}

export default App;
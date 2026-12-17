import MiBoton from "./components/ui/MiBoton";

function App() {
  return (
    <div className="text-grey-500">
      <h1 className="text-2xl font-bold">App Web</h1>
      <MiBoton variant="primary">Texto pasado como children</MiBoton>
      <MiBoton variant="secondary">Texto pasado como children</MiBoton>

    </div>
  );
}

export default App;

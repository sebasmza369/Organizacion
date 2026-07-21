import { useState } from "react";
import "./App.css";
import Resumen from "./components/resumen";
import Formulario from "./components/Formulario";
import ListaAlumnos from "./components/ListaAlumnos";

function App() {
  const [alumnos, setAlumnos] = useState([
    {
      id: 1,
      nombre: "Ana",
      curso: "5.º año",
    },
    {
      id: 2,
      nombre: "Martín",
      curso: "4.º año",
    },
  ]); 

  function agregarAlumno(nombre, curso) {
    const nuevoAlumno = {
      id: Date.now(),
      nombre: nombre,
      curso: curso,
    };
    setAlumnos([...alumnos, nuevoAlumno]);
  }

  function eliminarAlumno(id) {
    const confirmar = confirm(
      "¿Deseás eliminar este alumno?"
    );

    if (!confirmar) {
      return;
    }

    const alumnosActualizados = alumnos.filter(
      function (alumno) {
        return alumno.id !== id;
      }
    );

    setAlumnos(alumnosActualizados);
  }

  return (
    <main className="contenedor">
      <h1>Registro de alumnos</h1>

     <Formulario agregarAlumno={agregarAlumno}/>
            
     {/* primer componente */}
     <Resumen total={alumnos.length} />  

      <ListaAlumnos alumnos={alumnos} eliminarAlumno={eliminarAlumno} />
    </main>
  );
}

export default App;
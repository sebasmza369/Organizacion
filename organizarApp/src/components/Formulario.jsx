
import { useState } from "react";

function Formulario({ agregarAlumno }) {
  const [nombre, setNombre] = useState("");
  const [curso, setCurso] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (nombre.trim() === "" || curso.trim() === "") {
      alert("Completá todos los campos.");
      return;
    }

    // Aquí llamamos a la función que vino por props desde App
    agregarAlumno(nombre, curso);

    // Limpiamos los inputs
    setNombre("");
    setCurso("");
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="curso">Curso</label>
        <select
          id="curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        >
          <option value="">Seleccioná un curso</option>
          <option value="3.º año">3.º año</option>
          <option value="4.º año">4.º año</option>
          <option value="5.º año">5.º año</option>
        </select>
      </div>

      <button type="submit">Agregar alumno</button>
    </form>
  );
}

export default Formulario;
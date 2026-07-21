import TarjetaAlumno from "./TarjetaAlumno";

function ListaAlumnos({ alumnos, eliminarAlumno }) {
  return (
    <section className="seccion-alumnos">
      <h2>Alumnos registrados</h2>

      {alumnos.length === 0 ? (
        <p>No hay alumnos registrados.</p>
      ) : (
        <div className="lista-alumnos">
          {alumnos.map((alumno) => (
            <TarjetaAlumno 
              key={alumno.id} 
              alumno={alumno} 
              eliminarAlumno={eliminarAlumno} 
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListaAlumnos;
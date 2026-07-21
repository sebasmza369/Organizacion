
function TarjetaAlumno({ alumno, eliminarAlumno }) {
  return (
    <article className="card-alumno">
      <h3>{alumno.nombre}</h3>
      <p>Curso: {alumno.curso}</p>
      <button
        type="button"
        onClick={function () {
          eliminarAlumno(alumno.id);
        }}
      >
        Eliminar
      </button>
    </article>
  );
}

export default TarjetaAlumno;
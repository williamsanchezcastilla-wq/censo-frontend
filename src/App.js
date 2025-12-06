import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    id: "",
    nombre: "",
    apellido: "",
    sexo: "",
    edad: "",
    direccion: "",
    municipio: "",
    estrato: "",
    nivelEducativo: "",
  });

  const [censos, setCensos] = useState([]);

  // Cargar datos automáticamente al abrir la página
  useEffect(() => {
    fetchCensos();
  }, []);

  const fetchCensos = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/censos");
      setCensos(response.data);
    } catch (error) {
      console.error("Error al cargar censos", error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Crear o Actualizar
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (form.id) {
        // Actualizar
        await axios.put(`http://localhost:8080/api/censos/${form.id}`, form);
      } else {
        // Crear
        await axios.post("http://localhost:8080/api/censos", form);
      }

      // Reset formulario
      setForm({
        id: "",
        nombre: "",
        apellido: "",
        sexo: "",
        edad: "",
        direccion: "",
        municipio: "",
        estrato: "",
        nivelEducativo: "",
      });

      fetchCensos();
    } catch (error) {
      console.error("Error al guardar", error);
    }
  };

  // ELIMINAR
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este registro?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/censos/${id}`);
      fetchCensos();
    } catch (error) {
      console.error("Error al eliminar", error);
    }
  };

  // EDITAR (cargar datos al formulario)
  const handleEdit = (censo) => {
    setForm({
      id: censo.id,
      nombre: censo.nombre,
      apellido: censo.apellido,
      sexo: censo.sexo,
      edad: censo.edad,
      direccion: censo.direccion,
      municipio: censo.municipio,
      estrato: censo.estrato,
      nivelEducativo: censo.nivelEducativo,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{form.id ? "Editar Censo" : "Registrar Censo"}</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        {[
          "nombre",
          "apellido",
          "sexo",
          "edad",
          "direccion",
          "municipio",
          "estrato",
          "nivelEducativo",
        ].map((key) => (
          <div key={key} style={{ marginBottom: "10px" }}>
            <label style={{ textTransform: "capitalize" }}>{key}: </label>
            <input
              type="text"
              name={key}
              value={form[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <button type="submit" style={{ padding: "5px 15px" }}>
          {form.id ? "Actualizar" : "Guardar"}
        </button>

        {form.id && (
          <button
            type="button"
            onClick={() =>
              setForm({
                id: "",
                nombre: "",
                apellido: "",
                sexo: "",
                edad: "",
                direccion: "",
                municipio: "",
                estrato: "",
                nivelEducativo: "",
              })
            }
            style={{ marginLeft: "10px", padding: "5px 15px" }}
          >
            Cancelar
          </button>
        )}
      </form>

      <h2>Lista de Censos</h2>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Sexo</th>
            <th>Edad</th>
            <th>Dirección</th>
            <th>Municipio</th>
            <th>Estrato</th>
            <th>Nivel Educativo</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {censos.map((censo) => (
            <tr key={censo.id}>
              <td>{censo.id}</td>
              <td>{censo.nombre}</td>
              <td>{censo.apellido}</td>
              <td>{censo.sexo}</td>
              <td>{censo.edad}</td>
              <td>{censo.direccion}</td>
              <td>{censo.municipio}</td>
              <td>{censo.estrato}</td>
              <td>{censo.nivelEducativo}</td>

              <td>
                <button
                  onClick={() => handleEdit(censo)}
                  style={{
                    background: "orange",
                    color: "white",
                    marginRight: "10px",
                  }}
                >
                  Editar
                </button>

                <button
                  onClick={() => handleDelete(censo.id)}
                  style={{ background: "red", color: "white" }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';

export default function SingerForm({ singer, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    generoMusical: '',
  });

  useEffect(() => {
    if (singer) {
      setFormData({
        nombre: singer.nombre,
        edad: singer.edad,
        generoMusical: singer.generoMusical,
      });
    }
  }, [singer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      edad: parseInt(formData.edad),
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ej: Freddie Mercury"
          required
        />
      </div>

      <div className="input-group">
        <label htmlFor="edad">Edad</label>
        <input
          type="number"
          id="edad"
          name="edad"
          value={formData.edad}
          onChange={handleChange}
          placeholder="Ej: 30"
          min="1"
          required
        />
      </div>

      <div className="input-group">
        <label htmlFor="generoMusical">Género Musical</label>
        <input
          type="text"
          id="generoMusical"
          name="generoMusical"
          value={formData.generoMusical}
          onChange={handleChange}
          placeholder="Ej: Rock, Pop, Jazz"
          required
        />
      </div>

      <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary">
          {singer ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
}

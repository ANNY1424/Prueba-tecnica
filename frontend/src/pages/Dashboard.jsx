import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { singersAPI } from '../services/api';
import SingerForm from '../components/SingerForm';
import '../index.css';

export default function Dashboard() {
  const [singers, setSingers] = useState([]);
  const [filteredSingers, setFilteredSingers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSinger, setEditingSinger] = useState(null);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResults, setAiResults] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadSingers();
  }, []);

  const loadSingers = async () => {
    try {
      setLoading(true);
      const data = await singersAPI.getAll();
      setSingers(data);
      setFilteredSingers(data);
      setError('');
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      } else {
        setError('Error al cargar cantantes');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (singerData) => {
    try {
      await singersAPI.create(singerData);
      setShowModal(false);
      loadSingers();
    } catch (err) {
      setError('Error al crear cantante');
    }
  };

  const handleUpdate = async (singerData) => {
    try {
      await singersAPI.update(editingSinger.id, singerData);
      setShowModal(false);
      setEditingSinger(null);
      loadSingers();
    } catch (err) {
      setError('Error al actualizar cantante');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este cantante?')) return;
    
    try {
      await singersAPI.delete(id);
      loadSingers();
    } catch (err) {
      setError('Error al eliminar cantante');
    }
  };

  const handleAiQuery = async (e) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    try {
      const results = await singersAPI.queryByNaturalLanguage(aiQuery);
      setAiResults(results);
      setFilteredSingers(results);
    } catch (err) {
      setError('Error al procesar consulta');
    }
  };

  const clearAiQuery = () => {
    setAiQuery('');
    setAiResults(null);
    setFilteredSingers(singers);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const openCreateModal = () => {
    setEditingSinger(null);
    setShowModal(true);
  };

  const openEditModal = (singer) => {
    setEditingSinger(singer);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingSinger(null);
  };

  const username = localStorage.getItem('username');

  return (
    <div style={{ minHeight: '100vh', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              🎵 Dashboard de Cantantes
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Bienvenido, <strong>{username}</strong>
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* AI Query Section */}
        <div className="card card-glass mb-4">
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '1rem',
            color: 'var(--text-primary)',
          }}>
            🤖 Consulta con IA
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
            Pregunta en lenguaje natural sobre los cantantes
          </p>
          
          <form onSubmit={handleAiQuery} className="flex gap-2">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder='Ej: "Muéstrame cantantes de rock mayores de 30"'
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">
              Buscar
            </button>
            {aiResults && (
              <button type="button" className="btn btn-secondary" onClick={clearAiQuery}>
                Limpiar
              </button>
            )}
          </form>

          {aiResults !== null && (
            <div className="mt-3">
              <div className="alert alert-info">
                ✨ Encontrados {aiResults.length} resultado(s) para: "{aiQuery}"
              </div>
            </div>
          )}
        </div>

        {/* Singers Table */}
        <div className="card">
          <div className="flex justify-between items-center mb-3">
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>
              Cantantes ({filteredSingers.length})
            </h2>
            <button className="btn btn-primary" onClick={openCreateModal}>
              + Nuevo Cantante
            </button>
          </div>

          {loading ? (
            <div className="text-center" style={{ padding: '3rem' }}>
              <div className="spinner" style={{ margin: '0 auto' }}></div>
            </div>
          ) : filteredSingers.length === 0 ? (
            <div className="text-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
              <p>No se encontraron cantantes</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Edad</th>
                    <th>Género Musical</th>
                    <th style={{ textAlign: 'center' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSingers.map((singer) => (
                    <tr key={singer.id}>
                      <td>{singer.id}</td>
                      <td style={{ fontWeight: '600' }}>{singer.nombre}</td>
                      <td>{singer.edad} años</td>
                      <td>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--accent-gradient)',
                          fontSize: '0.875rem',
                          fontWeight: '500',
                        }}>
                          {singer.generoMusical}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-2" style={{ justifyContent: 'center' }}>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => openEditModal(singer)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(singer.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingSinger ? 'Editar Cantante' : 'Nuevo Cantante'}</h2>
              <button className="modal-close" onClick={closeModal}>
                ×
              </button>
            </div>
            <SingerForm
              singer={editingSinger}
              onSubmit={editingSinger ? handleUpdate : handleCreate}
              onCancel={closeModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}

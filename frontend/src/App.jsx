import { useEffect, useState } from 'react';

export default function App() {
  const [auditorias, setAuditorias] = useState([]);
  const [form, setForm] = useState({ titulo: '', descripcion: '', estado: 'Pendiente' });

  useEffect(() => {
    fetch('http://localhost:4000/api/auditorias')
      .then(res => res.json())
      .then(data => setAuditorias(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:4000/api/auditorias', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(newAuditoria => {
        setAuditorias([...auditorias, newAuditoria]);
        setForm({ titulo: '', descripcion: '', estado: 'Pendiente' });
      });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Sistema de Auditorías</h1>

      <table className="table-auto border mb-6 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Título</th>
            <th className="px-4 py-2 border">Estado</th>
          </tr>
        </thead>
        <tbody>
          {auditorias.map(a => (
            <tr key={a.id}>
              <td className="border px-4 py-2">{a.id}</td>
              <td className="border px-4 py-2">{a.titulo}</td>
              <td className="border px-4 py-2">{a.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input className="border p-2 w-full" name="titulo" value={form.titulo} onChange={handleChange} placeholder="Título" required />
        <textarea className="border p-2 w-full" name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Descripción"></textarea>
        <select className="border p-2 w-full" name="estado" value={form.estado} onChange={handleChange}>
          <option>Pendiente</option>
          <option>En progreso</option>
          <option>Finalizada</option>
        </select>
        <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Guardar</button>
      </form>
    </div>
  );
}

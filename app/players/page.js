'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';

export default function Players() {
  const [players, setPlayers] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [role, setRole] = useState('');
  const [country, setCountry] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [selectedTournament, setSelectedTournament] = useState('');

  useEffect(() => {
    const tournament = localStorage.getItem('selectedTournament');
    setSelectedTournament(tournament || '');
    loadPlayers(tournament || '');
  }, []);

  const loadPlayers = (tournamentId) => {
    const stored = localStorage.getItem('players');
    if (stored) {
      const all = JSON.parse(stored);
      setPlayers(tournamentId ? all.filter((p) => p.tournamentId === tournamentId) : []);
    }
  };

  const addPlayer = (e) => {
    e.preventDefault();
    if (!selectedTournament) {
      alert('Please select a tournament first');
      return;
    }
    const newPlayer = { id: Date.now().toString(), name, age, role, country, basePrice, tournamentId: selectedTournament, sold: false };
    const all = JSON.parse(localStorage.getItem('players') || '[]');
    const updated = [...all, newPlayer];
    localStorage.setItem('players', JSON.stringify(updated));
    loadPlayers(selectedTournament);
    setName(''); setAge(''); setRole(''); setCountry(''); setBasePrice('');
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Players</h1>
      {!selectedTournament && <p className="text-red-600 mb-4">Please select a tournament from the dropdown above</p>}
      <form onSubmit={addPlayer} className="bg-white p-6 rounded shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="p-2 border rounded" required />
          <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} className="p-2 border rounded" required />
          <select value={role} onChange={(e) => setRole(e.target.value)} className="p-2 border rounded" required>
            <option value="">Select Role</option>
            <option value="Batter">Batter</option>
            <option value="Bowler">Bowler</option>
            <option value="All rounder">All rounder</option>
          </select>
          <input type="text" placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} className="p-2 border rounded" required />
          <input type="number" placeholder="Base Price" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} className="p-2 border rounded" required />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add Player</button>
      </form>
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Age</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Country</th>
              <th className="p-3 text-left">Base Price</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.age}</td>
                <td className="p-3">{p.role}</td>
                <td className="p-3">{p.country}</td>
                <td className="p-3">₹{p.basePrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

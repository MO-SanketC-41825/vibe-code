'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('tournaments');
    if (stored) setTournaments(JSON.parse(stored));
  }, []);

  const addTournament = (e) => {
    e.preventDefault();
    const newTournament = { id: Date.now().toString(), name, playersCount: 0 };
    const updated = [...tournaments, newTournament];
    setTournaments(updated);
    localStorage.setItem('tournaments', JSON.stringify(updated));
    setName('');
  };

  const getPlayersCount = (tournamentId) => {
    const players = JSON.parse(localStorage.getItem('players') || '[]');
    return players.filter((p) => p.tournamentId === tournamentId).length;
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Tournaments</h1>
      <form onSubmit={addTournament} className="bg-white p-6 rounded shadow mb-6">
        <input
          type="text"
          placeholder="Tournament Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add Tournament</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tournaments.map((t) => (
          <div key={t.id} className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold">{t.name}</h2>
            <p className="text-gray-600">Players: {getPlayersCount(t.id)}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

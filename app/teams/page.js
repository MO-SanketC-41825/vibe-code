'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [selectedTournament, setSelectedTournament] = useState('');

  useEffect(() => {
    const tournament = localStorage.getItem('selectedTournament');
    setSelectedTournament(tournament || '');
    loadTeams(tournament || '');
  }, []);

  const loadTeams = (tournamentId) => {
    const stored = localStorage.getItem('teams');
    const players = JSON.parse(localStorage.getItem('players') || '[]');
    if (stored) {
      const all = JSON.parse(stored);
      const filtered = tournamentId ? all.filter((t) => t.tournamentId === tournamentId) : [];
      const teamsWithPlayers = filtered.map(team => ({
        ...team,
        players: players.filter(p => p.soldTo === team.id)
      }));
      setTeams(teamsWithPlayers);
    }
  };

  const addTeam = (e) => {
    e.preventDefault();
    if (!selectedTournament) {
      alert('Please select a tournament first');
      return;
    }
    const newTeam = { id: Date.now().toString(), name, budget, tournamentId: selectedTournament, spent: 0 };
    const all = JSON.parse(localStorage.getItem('teams') || '[]');
    const updated = [...all, newTeam];
    localStorage.setItem('teams', JSON.stringify(updated));
    loadTeams(selectedTournament);
    setName(''); setBudget('');
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Teams</h1>
      {!selectedTournament && <p className="text-red-600 mb-4">Please select a tournament from the dropdown above</p>}
      <form onSubmit={addTeam} className="bg-white p-6 rounded shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input type="text" placeholder="Team Name" value={name} onChange={(e) => setName(e.target.value)} className="p-2 border rounded" required />
          <input type="number" placeholder="Budget" value={budget} onChange={(e) => setBudget(e.target.value)} className="p-2 border rounded" required />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add Team</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teams.map((t) => (
          <div key={t.id} className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold">{t.name}</h2>
            <p className="text-gray-600">Budget: ₹{t.budget}</p>
            <p className="text-gray-600">Remaining: ₹{t.budget - (t.spent || 0)}</p>
            {t.players && t.players.length > 0 && (
              <div className="mt-4">
                <h3 className="font-bold mb-2">Players:</h3>
                {t.players.map(p => (
                  <div key={p.id} className="text-sm text-gray-700 mb-1">
                    {p.name} - {p.role} - ₹{p.soldPrice}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

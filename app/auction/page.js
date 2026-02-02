'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';

export default function Auction() {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [currentBid, setCurrentBid] = useState(0);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedTournament, setSelectedTournament] = useState('');

  useEffect(() => {
    const tournament = localStorage.getItem('selectedTournament');
    setSelectedTournament(tournament || '');
    loadData(tournament || '');
  }, []);

  const loadData = (tournamentId) => {
    const allPlayers = JSON.parse(localStorage.getItem('players') || '[]');
    const allTeams = JSON.parse(localStorage.getItem('teams') || '[]');
    setPlayers(allPlayers.filter((p) => p.tournamentId === tournamentId && !p.sold));
    setTeams(allTeams.filter((t) => t.tournamentId === tournamentId));
  };

  const startAuction = (player) => {
    setCurrentPlayer(player);
    setCurrentBid(parseInt(player.basePrice));
    setSelectedTeam('');
  };

  const placeBid = () => {
    if (!selectedTeam) {
      alert('Select a team');
      return;
    }
    const team = teams.find(t => t.id === selectedTeam);
    if (team && (team.budget - (team.spent || 0)) < currentBid + 50) {
      alert('Insufficient budget');
      return;
    }
    setCurrentBid(currentBid + 50);
  };

  const soldPlayer = () => {
    if (!selectedTeam) {
      alert('Select a team');
      return;
    }
    const allPlayers = JSON.parse(localStorage.getItem('players') || '[]');
    const allTeams = JSON.parse(localStorage.getItem('teams') || '[]');
    
    const playerIndex = allPlayers.findIndex((p) => p.id === currentPlayer.id);
    allPlayers[playerIndex].sold = true;
    allPlayers[playerIndex].soldTo = selectedTeam;
    allPlayers[playerIndex].soldPrice = currentBid;
    
    const teamIndex = allTeams.findIndex((t) => t.id === selectedTeam);
    allTeams[teamIndex].spent = (allTeams[teamIndex].spent || 0) + currentBid;
    
    localStorage.setItem('players', JSON.stringify(allPlayers));
    localStorage.setItem('teams', JSON.stringify(allTeams));
    
    loadData(selectedTournament);
    setCurrentPlayer(null);
    setCurrentBid(0);
    setSelectedTeam('');
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Auction</h1>
      {!selectedTournament && <p className="text-red-600 mb-4">Please select a tournament from the dropdown above</p>}
      
      {currentPlayer && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <h2 className="text-2xl font-bold mb-4">Current Auction: {currentPlayer.name}</h2>
          <p className="mb-2">Role: {currentPlayer.role} | Country: {currentPlayer.country}</p>
          <p className="text-xl font-bold mb-4">Current Bid: ₹{currentBid}</p>
          <div className="flex flex-wrap gap-4 mb-4">
            <select value={selectedTeam} onChange={(e) => setSelectedTeam(e.target.value)} className="p-2 border rounded">
              <option value="">Select Team</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>{t.name} (₹{t.budget - (t.spent || 0)} left)</option>
              ))}
            </select>
            <button onClick={placeBid} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Raise Bid (+₹50)</button>
            <button onClick={soldPlayer} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Sold</button>
            <button onClick={() => setCurrentPlayer(null)} className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {players.map((p) => (
          <div key={p.id} className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-gray-600">{p.role} | {p.country}</p>
            <p className="text-gray-600">Base Price: ₹{p.basePrice}</p>
            <button onClick={() => startAuction(p)} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Start Auction</button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

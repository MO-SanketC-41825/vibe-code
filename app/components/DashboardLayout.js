'use client';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [tournaments, setTournaments] = useState([]);
  const [selectedTournament, setSelectedTournament] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      if (!isLoggedIn) router.push('/login');
      
      const stored = localStorage.getItem('tournaments');
      if (stored) {
        const parsed = JSON.parse(stored);
        setTournaments(parsed);
        const current = localStorage.getItem('selectedTournament');
        if (current) setSelectedTournament(current);
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  const handleTournamentChange = (e) => {
    const value = e.target.value;
    setSelectedTournament(value);
    localStorage.setItem('selectedTournament', value);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4">
            <Link href="/tournaments" className={`hover:underline ${pathname === '/tournaments' ? 'font-bold' : ''}`}>Tournaments</Link>
            <Link href="/auction" className={`hover:underline ${pathname === '/auction' ? 'font-bold' : ''}`}>Auction</Link>
            <Link href="/players" className={`hover:underline ${pathname === '/players' ? 'font-bold' : ''}`}>Players</Link>
            <Link href="/teams" className={`hover:underline ${pathname === '/teams' ? 'font-bold' : ''}`}>Teams</Link>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {tournaments.length > 0 && (
              <select value={selectedTournament} onChange={handleTournamentChange} className="p-2 rounded text-black">
                <option value="">Select Tournament</option>
                {tournaments.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            )}
            <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">Logout</button>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">{children}</main>
    </div>
  );
}

import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import CoachPage from './pages/CoachPage';
import MarketplacePage from './pages/MarketplacePage';
import ProfilePage from './pages/ProfilePage';
import SubscriptionPage from './pages/SubscriptionPage';

const links = [
  ['/', 'Home'],
  ['/chat', 'Chat'],
  ['/coach', 'AI Coach'],
  ['/marketplace', 'Marketplace'],
  ['/profile', 'Profil'],
  ['/subscription', 'Abonnement'],
];

export default function App() {
  return (
    <div className="app dark">
      <aside className="sidebar">
        <h1>AI Life Helper</h1>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className="nav-link">
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/coach" element={<CoachPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/subscription" element={<SubscriptionPage />} />
        </Routes>
      </main>
    </div>
  );
}

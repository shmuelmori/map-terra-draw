import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ServersPage from './pages/ServersPage';
import ServerDetails from './pages/ServerDetails';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/servers" element={<ServersPage />} />
          <Route path="/servers/:id" element={<ServerDetails />} />
          <Route path="*" element={<p className="text-gray-400">Page not found.</p>} />
        </Routes>
      </main>
    </div>
  );
}

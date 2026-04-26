import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Classes from './pages/Classes';
import Faculty from './pages/Faculty';
import Attendance from './pages/Attendance';
import Fees from './pages/Fees';
import Workflows from './pages/Workflows';

export default function App() {
  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Students', path: '/students' },
    { name: 'Classes', path: '/classes' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Attendance', path: '/attendance' },
    { name: 'Fees', path: '/fees' },
    { name: 'Workflows', path: '/workflows' }
  ];

  return (
    <Router>
      <div className="flex min-h-screen bg-gray-950 text-white">
        <Toaster position="top-right" />
        
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900/50 border-r border-white/5 backdrop-blur-xl fixed h-full">
          <div className="p-8">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">ScholarLink</h1>
          </div>
          <nav className="px-4 space-y-2">
            {navItems.map(item => (
              <NavLink 
                key={item.path} 
                to={item.path}
                className={({isActive}) => `block px-4 py-3 rounded-xl transition ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/fees" element={<Fees />} />
            <Route path="/workflows" element={<Workflows />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

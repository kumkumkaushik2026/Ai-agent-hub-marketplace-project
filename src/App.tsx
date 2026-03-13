import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import AgentDetails from './pages/AgentDetails';
import PublishAgent from './pages/PublishAgent';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-primary text-primary transition-colors duration-300">
        <Navbar />
        
        <main className="flex-1 w-full bg-primary relative overflow-hidden">
          {/* subtle background glow */}
          <div className="absolute top-[20%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)' }}></div>
          
          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/agent/:id" element={<AgentDetails />} />
              <Route path="/publish" element={<PublishAgent />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Routes>
          </div>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;

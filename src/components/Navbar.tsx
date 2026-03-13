import { Link } from 'react-router-dom';
import { Bot, Search, Wallet } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b border-color py-4 bg-primary/80" style={{ backdropFilter: 'blur(8px)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-br" style={{ background: 'var(--accent-gradient)' }}>
            <Bot size={24} color="white" />
          </div>
          <span className="text-xl font-bold bg-gradient-text tracking-tight">AgentHub</span>
        </Link>
        
        {/* Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Explore Agents</Link>
          <Link to="/publish" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Publish Agent</Link>
          <Link to="/leaderboard" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Leaderboard</Link>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-tertiary px-3 py-1.5 rounded-full border border-color">
            <Search size={16} className="text-secondary" />
            <input 
              type="text" 
              placeholder="Search agents..." 
              className="bg-transparent border-none text-sm focus:outline-none text-primary w-32 md:w-48 placeholder:text-secondary"
            />
          </div>
          
          <button className="btn btn-secondary text-sm hidden sm:flex">
            <Wallet size={16} />
            Connect
          </button>
        </div>

      </div>
    </nav>
  );
}

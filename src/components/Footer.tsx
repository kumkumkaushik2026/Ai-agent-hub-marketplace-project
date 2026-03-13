import { Link } from 'react-router-dom';
import { Bot, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-color bg-secondary py-12">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg" style={{ background: 'var(--accent-gradient)' }}>
              <Bot size={20} color="white" />
            </div>
            <span className="text-xl font-bold bg-gradient-text tracking-tight">AgentHub</span>
          </Link>
          <p className="text-secondary mb-6 max-w-sm">
            Discover, run, and publish powerful AI agents. The premier marketplace for developers and users to interact with state-of-the-art AI tools.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 bg-tertiary rounded-full text-secondary hover:text-accent hover:bg-opacity-80 transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="p-2 bg-tertiary rounded-full text-secondary hover:text-accent hover:bg-opacity-80 transition-all">
              <Github size={18} />
            </a>
            <a href="#" className="p-2 bg-tertiary rounded-full text-secondary hover:text-accent hover:bg-opacity-80 transition-all">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-primary mb-4">Platform</h4>
          <ul className="flex flex-col gap-2">
            <li><Link to="/" className="text-secondary hover:text-primary transition-colors text-sm">Explore Agents</Link></li>
            <li><Link to="/publish" className="text-secondary hover:text-primary transition-colors text-sm">Publish Agent</Link></li>
            <li><Link to="/leaderboard" className="text-secondary hover:text-primary transition-colors text-sm">Leaderboard</Link></li>
            <li><a href="#" className="text-secondary hover:text-primary transition-colors text-sm">Pricing</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-primary mb-4">Resources</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className="text-secondary hover:text-primary transition-colors text-sm">Documentation</a></li>
            <li><a href="#" className="text-secondary hover:text-primary transition-colors text-sm">API Reference</a></li>
            <li><a href="#" className="text-secondary hover:text-primary transition-colors text-sm">Community</a></li>
            <li><a href="#" className="text-secondary hover:text-primary transition-colors text-sm">Blog</a></li>
          </ul>
        </div>

      </div>
      
      <div className="container mt-12 pt-8 border-t border-color flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-secondary text-sm">
          &copy; {new Date().getFullYear()} AgentHub. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-secondary text-sm hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-secondary text-sm hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

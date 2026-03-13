import { Link } from 'react-router-dom';
import { Search, Star, Play, ArrowRight, TrendingUp, Code, BookOpen, Presentation, Zap } from 'lucide-react';

// Mock data
const AGENTS = [
  { id: '1', name: 'Resume Analyzer', desc: 'Analyzes your resume against job descriptions to suggest improvements and score fit.', category: 'Productivity', creator: 'TalentAI', rating: 4.9, icon: <BookOpen className="text-blue-400" size={24} /> },
  { id: '2', name: 'Startup Idea Validator', desc: 'Simulates market research and user interviews to evaluate micro-startup concepts.', category: 'Web3', creator: 'BuildFast', rating: 4.8, icon: <Zap className="text-yellow-400" size={24} /> },
  { id: '3', name: 'Research Paper Summarizer', desc: 'Condenses dense academic papers into digestible insights, extracting methodology and results.', category: 'Research', creator: 'ScholarBot', rating: 4.7, icon: <Search className="text-green-400" size={24} /> },
  { id: '4', name: 'Social Media Post Generator', desc: 'Generates viral threads and engaging copy for Twitter, LinkedIn, and Instagram.', category: 'Marketing', creator: 'ViralGen', rating: 4.9, icon: <TrendingUp className="text-pink-400" size={24} /> },
  { id: '5', name: 'Smart Contract Auditor', desc: 'Analyzes Web3 solidity contracts for common vulnerabilities and optimization opportunities.', category: 'Coding', creator: 'SecurEth', rating: 4.6, icon: <Code className="text-purple-400" size={24} /> },
  { id: '6', name: 'Pitch Deck Generator', desc: 'Creates structural outlines and copy for startup pitch decks based on one-line descriptions.', category: 'Productivity', creator: 'FounderKit', rating: 4.5, icon: <Presentation className="text-orange-400" size={24} /> },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="container py-20 md:py-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tertiary border border-color mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
          <span className="text-xs font-medium text-secondary">Platform v2.0 is live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Discover and Use <br className="hidden md:block"/>
          <span className="bg-gradient-text">Powerful AI Agents</span>
        </h1>
        
        <p className="text-lg md:text-xl text-secondary max-w-2xl mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          The premier marketplace where developers publish state-of-the-art AI agents and users discover, run, and integrate them instantly.
        </p>
        
        <div className="w-full max-w-2xl relative animate-fade-in flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: '0.3s' }}>
          <div className="relative w-full sm:w-2/3">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary" size={20} />
            <input 
              type="text" 
              placeholder="Search agents, categories, or creators..."
              className="input pl-12 py-3 w-full text-base"
              style={{ borderRadius: 'var(--radius-full)' }}
            />
          </div>
          <button className="btn btn-primary py-3 px-8" style={{ borderRadius: 'var(--radius-full)' }}>
            Explore Agents
          </button>
        </div>
      </section>

      {/* Categories Bar */}
      <section className="border-y border-color bg-secondary/50 py-4 mb-16 overflow-x-auto">
        <div className="container flex items-center justify-between gap-4 min-w-max">
          {['All Categories', 'Productivity', 'Coding', 'Research', 'Marketing', 'Web3'].map((cat, i) => (
            <button key={cat} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-primary border border-color text-primary shadow-sm' : 'text-secondary hover:text-primary hover:bg-tertiary'}`}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Agent Marketplace Grid */}
      <section className="container pb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Trending Agents</h2>
          <Link to="/leaderboard" className="text-sm font-medium text-accent hover:underline flex items-center gap-1">
            View Leaderboard <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENTS.map((agent, i) => (
            <div key={agent.id} className="card animate-fade-in" style={{ animationDelay: `${0.1 * (i+1)}s` }}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-tertiary rounded-xl border border-color">
                  {agent.icon}
                </div>
                <div className="badge badge-accent">
                  <Star size={12} className="mr-1 inline fill-current" />
                  {agent.rating}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-2">{agent.name}</h3>
              <p className="text-sm text-secondary mb-4 flex-grow line-clamp-2">{agent.desc}</p>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="badge bg-primary">{agent.category}</div>
                <span className="text-xs text-secondary">by <span className="text-primary font-medium">{agent.creator}</span></span>
              </div>
              
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-color/50">
                <Link to={`/agent/${agent.id}`} className="btn btn-primary flex-1 py-2 text-sm">
                  <Play size={16} /> Run Agent
                </Link>
                <Link to={`/agent/${agent.id}`} className="btn btn-secondary py-2 px-4 text-sm">
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="container pb-32">
        <div className="card text-center py-16 px-6 bg-gradient-to-br from-tertiary to-secondary border-accent-primary/20 relative overflow-hidden">
          {/* subtle glow */}
          <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at center, var(--accent-secondary) 0%, transparent 60%)' }}></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Are you a developer?</h2>
            <p className="text-lg text-secondary mb-8">
              Join hundreds of developers who have published their AI agents on AgentHub. Monetize your creations and reach a global audience.
            </p>
            <Link to="/publish" className="btn btn-primary py-3 px-8 text-lg" style={{ borderRadius: 'var(--radius-full)' }}>
              Publish Your Agent
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

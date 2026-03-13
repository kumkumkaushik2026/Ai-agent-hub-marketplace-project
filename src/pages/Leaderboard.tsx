import { Trophy, TrendingUp, Star, Play } from 'lucide-react';

const TOP_AGENTS = [
  { rank: 1, name: 'Resume Analyzer', creator: 'TalentAI', runs: '124.5k', rating: 4.9, category: 'Productivity' },
  { rank: 2, name: 'Startup Idea Validator', creator: 'BuildFast', runs: '98.2k', rating: 4.8, category: 'Web3' },
  { rank: 3, name: 'Social Media Post Generator', creator: 'ViralGen', runs: '85.1k', rating: 4.9, category: 'Marketing' },
  { rank: 4, name: 'Research Paper Summarizer', creator: 'ScholarBot', runs: '72.3k', rating: 4.7, category: 'Research' },
  { rank: 5, name: 'Pitch Deck Generator', creator: 'FounderKit', runs: '64.9k', rating: 4.5, category: 'Productivity' },
  { rank: 6, name: 'Smart Contract Auditor', creator: 'SecurEth', runs: '51.4k', rating: 4.6, category: 'Coding' },
  { rank: 7, name: 'SEO Content Writer', creator: 'ContentAI', runs: '48.2k', rating: 4.4, category: 'Marketing' },
  { rank: 8, name: 'Diet Plan Creator', creator: 'HealthBot', runs: '39.8k', rating: 4.3, category: 'Productivity' },
];

export default function Leaderboard() {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-center text-center mb-12 animate-fade-in">
        <div className="p-4 bg-tertiary rounded-full border border-color mb-6 relative">
          <Trophy size={48} className="text-yellow-400" />
          <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-accent-primary animate-ping"></div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Agent Leaderboard</h1>
        <p className="text-xl text-secondary max-w-2xl">
          Discover the most popular and highly-rated AI agents on the platform, ranked by total runs.
        </p>
      </div>
      
      <div className="card w-full overflow-hidden p-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-tertiary/50 border-b border-color">
                <th className="px-6 py-4 text-sm font-semibold text-secondary w-16 text-center">Rank</th>
                <th className="px-6 py-4 text-sm font-semibold text-secondary">Agent Name</th>
                <th className="px-6 py-4 text-sm font-semibold text-secondary">Creator</th>
                <th className="px-6 py-4 text-sm font-semibold text-secondary">Category</th>
                <th className="px-6 py-4 text-sm font-semibold text-secondary text-right">Total Runs</th>
                <th className="px-6 py-4 text-sm font-semibold text-secondary text-center">Rating</th>
                <th className="px-6 py-4 text-sm font-semibold text-secondary text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {TOP_AGENTS.map((agent, index) => (
                <tr 
                  key={index} 
                  className={`border-b border-color/50 hover:bg-tertiary/50 transition-colors ${index < 3 ? 'bg-accent-primary/5' : ''}`}
                >
                  <td className="px-6 py-5 text-center">
                    {index === 0 && <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-400/20 text-yellow-400 font-bold border border-yellow-400/30">1</span>}
                    {index === 1 && <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-300/20 text-gray-300 font-bold border border-gray-300/30">2</span>}
                    {index === 2 && <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-400/20 text-orange-400 font-bold border border-orange-400/30">3</span>}
                    {index > 2 && <span className="font-semibold text-secondary">{agent.rank}</span>}
                  </td>
                  <td className="px-6 py-5 font-bold text-primary flex items-center gap-2">
                    {agent.name}
                    {index < 3 && <TrendingUp size={14} className="text-success" />}
                  </td>
                  <td className="px-6 py-5 text-secondary">{agent.creator}</td>
                  <td className="px-6 py-5">
                    <span className="badge bg-primary border-color">{agent.category}</span>
                  </td>
                  <td className="px-6 py-5 text-right font-mono text-primary font-medium">{agent.runs}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-1 font-medium text-warning">
                      <Star size={14} className="fill-current" />
                      {agent.rating}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button className="btn btn-secondary py-1.5 px-3 text-xs w-full">
                       <Play size={12} /> Run
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
}

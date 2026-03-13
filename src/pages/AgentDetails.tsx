import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Play, BookOpen, Zap, ArrowLeft, Terminal, Trash2 } from 'lucide-react';

const AGENTS = [
  { id: '1', name: 'Resume Analyzer', desc: 'Analyzes your resume against job descriptions to suggest improvements and score fit.', category: 'Productivity', creator: 'TalentAI', rating: 4.9, icon: <BookOpen className="text-blue-400" size={32} /> },
  { id: '2', name: 'Startup Idea Validator', desc: 'Simulates market research and user interviews to evaluate micro-startup concepts.', category: 'Web3', creator: 'BuildFast', rating: 4.8, icon: <Zap className="text-yellow-400" size={32} /> },
];

export default function AgentDetails() {
  const { id } = useParams();
  const agent = AGENTS.find(a => a.id === id) || AGENTS[0]; // fallback
  
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    if (!input.trim()) return;
    setIsRunning(true);
    
    // Simulate API call
    setTimeout(() => {
      setOutput(`Here is the simulated result for "${input}". The agent processed your input and generated this response. This is a mockup of how the AI would actually reply to your query using state-of-the-art models.`);
      setIsRunning(false);
    }, 1500);
  };

  const clearInput = () => {
    setInput('');
    setOutput(null);
  };

  return (
    <div className="container py-8">
      <Link to="/" className="inline-flex items-center text-secondary hover:text-primary mb-8 transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Back to Marketplace
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side - Agent Info */}
        <div className="lg:col-span-1">
          <div className="card h-full">
            <div className="p-4 bg-tertiary rounded-2xl border border-color w-fit mb-6">
              {agent.icon}
            </div>
            
            <h1 className="text-3xl font-bold mb-3">{agent.name}</h1>
            <p className="text-secondary mb-6 text-lg">{agent.desc}</p>
            
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center justify-between py-3 border-b border-color">
                <span className="text-secondary">Creator</span>
                <span className="font-medium text-primary">{agent.creator}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-color">
                <span className="text-secondary">Category</span>
                <div className="badge bg-primary">{agent.category}</div>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-color">
                <span className="text-secondary">Rating</span>
                <div className="flex items-center text-warning font-medium">
                  <Star size={16} className="fill-current mr-1" /> {agent.rating}
                </div>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-color">
                <span className="text-secondary">Pricing</span>
                <div className="badge badge-accent bg-transparent">Free Tier</div>
              </div>
            </div>
            
            <div className="mt-auto">
              <h4 className="font-semibold mb-3">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {['ai', 'tool', agent.category.toLowerCase()].map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-tertiary rounded-md text-xs text-secondary border border-color">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Side - Interactive Demo */}
        <div className="lg:col-span-2">
          <div className="card h-full flex flex-col">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-color">
              <Terminal size={20} className="text-accent" />
              <h2 className="text-xl font-bold tracking-tight">Interactive Demo</h2>
            </div>
            
            <div className="flex-1 flex flex-col gap-4">
              {/* Output Area */}
              <div className="flex-1 bg-primary rounded-xl border border-color p-6 min-h-[300px] overflow-y-auto flex flex-col">
                {output ? (
                  <div className="animate-fade-in flex flex-col gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center shrink-0 border border-color">
                        <span className="text-xs">You</span>
                      </div>
                      <div className="px-4 py-3 rounded-2xl bg-tertiary border border-color text-primary max-w-[80%]">
                        {input}
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-accent-gradient flex items-center justify-center shrink-0">
                        <Bot size={16} color="white" />
                      </div>
                      <div className="px-4 py-3 rounded-2xl bg-secondary border border-color text-primary max-w-[80%] flex items-start gap-2">
                         <p>{output}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="m-auto text-center text-secondary p-8 flex flex-col items-center opacity-50">
                    <Bot size={48} className="mb-4 text-tertiary" />
                    <p>Enter a prompt below to see the agent in action.</p>
                  </div>
                )}
              </div>
              
              {/* Input Area */}
              <div className="relative mt-4">
                <textarea 
                  className="input pr-32 py-4 resize-none min-h-[120px]"
                  placeholder="Paste your resume or ask a question..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isRunning}
                ></textarea>
                
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button 
                    onClick={clearInput}
                    className="p-2 text-secondary hover:text-error transition-colors rounded-lg hover:bg-tertiary"
                    title="Clear Input"
                    disabled={isRunning || (!input && !output)}
                  >
                    <Trash2 size={20} />
                  </button>
                  <button 
                    onClick={handleRun}
                    className="btn btn-primary px-4 py-2"
                    disabled={isRunning || !input.trim()}
                  >
                    {isRunning ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                        Running
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Play size={16} /> Run Agent
                      </span>
                    )}
                  </button>
                </div>
              </div>
              
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

function Bot(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} {...props}><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>;
}

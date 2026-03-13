import { useState } from 'react';
import { Upload, CheckCircle2 } from 'lucide-react';

export default function PublishAgent() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="container py-20 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="card text-center max-w-md w-full animate-fade-in py-12">
          <div className="w-20 h-20 rounded-full bg-success/20 text-success flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Agent Published!</h2>
          <p className="text-secondary mb-8">
            Your AI agent has been successfully published to the AgentHub marketplace and is now available for users.
          </p>
          <div className="flex flex-col gap-3">
            <button className="btn btn-primary w-full py-3" onClick={() => setIsSubmitted(false)}>
              Publish Another Agent
            </button>
            <button className="btn btn-secondary w-full py-3">
              View My Agents
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-3xl">
      <div className="mb-10 text-center animate-fade-in">
        <h1 className="text-4xl font-bold mb-4">Publish Your Agent</h1>
        <p className="text-secondary text-lg">
          Share your custom AI model or prompt chain with the world.
        </p>
      </div>
      
      <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-primary">Agent Name <span className="text-error">*</span></label>
              <input required type="text" className="input" placeholder="e.g. Code Reviewer Bot" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-primary">Category <span className="text-error">*</span></label>
              <select required className="input appearance-none bg-tertiary text-primary" style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23A1A1AA%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem top 50%', backgroundSize: '0.65rem auto' }}>
                <option value="">Select Category</option>
                <option value="productivity">Productivity</option>
                <option value="coding">Coding</option>
                <option value="research">Research</option>
                <option value="marketing">Marketing</option>
                <option value="web3">Web3</option>
              </select>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary">Short Description <span className="text-error">*</span></label>
            <input required type="text" className="input" placeholder="A one sentence description of what your agent does..." />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary">Prompt Template / Instructions</label>
            <textarea 
              className="input min-h-[150px] resize-y" 
              placeholder="System prompt or instructions for the AI model..."
            ></textarea>
            <span className="text-xs text-secondary">Optional: Describe the core logic behind your agent.</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-primary">Tags</label>
              <input type="text" className="input" placeholder="e.g. #marketing #seo (comma separated)" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-primary">Pricing Model</label>
              <div className="flex items-center gap-4 mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="pricing" className="accent-accent" defaultChecked />
                  <span className="text-sm">Free</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="pricing" className="accent-accent" />
                  <span className="text-sm">Paid (Credits per run)</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary">Upload Thumbnail / Icon</label>
            <div className="border-2 border-dashed border-color rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-accent-primary transition-colors cursor-pointer bg-tertiary/30">
              <Upload size={32} className="text-secondary mb-3" />
              <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-secondary">SVG, PNG, JPG or GIF (max. 2MB)</p>
            </div>
          </div>
          
          <hr className="border-color my-4" />
          
          <div className="flex items-center justify-end gap-4">
            <button type="button" className="btn btn-ghost px-6">Cancel</button>
            <button type="submit" className="btn btn-primary px-8 py-2.5" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Agent'}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}

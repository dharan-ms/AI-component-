
import './App.css';

function App() {
  return (
    <div className="flex h-screen w-full bg-[var(--color-primary-bg)] text-white font-sans">
      
      {/* LEFT SIDEBAR */}
      <div className="w-[320px] shrink-0 bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border-dark)] flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--color-border-dark)]">
          <div className="relative w-7 h-7 flex items-center justify-center">
            {/* Logo Icon mockup */}
            <div className="absolute w-5 h-5 bg-purple-600 rounded-md top-0 left-0 mix-blend-screen mix-blend-plus-lighter opacity-80"></div>
            <div className="absolute w-5 h-5 bg-blue-600 rounded-md bottom-0 right-0 mix-blend-screen mix-blend-plus-lighter opacity-80"></div>
          </div>
          <h1 className="font-semibold tracking-wide text-[15px]">AI Component Builder</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5 pb-8 flex flex-col gap-6">
          {/* API Key Section */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-[var(--color-text-dim)] font-medium">OpenAI API Key</label>
            <div className="flex gap-2">
              <input 
                type="password" 
                defaultValue="sk-YZf4TYaONur8Englj5Kq0M7L8ur6XAlWBwjz3tA64xKtaKSJ"
                placeholder="sk-..." 
                className="flex-1 bg-[var(--color-input-bg)] border border-[var(--color-border-dark)] rounded-md px-3 py-1.5 text-sm outline-none focus:border-[var(--color-purple-accent)] transition-colors text-[var(--color-text-dim)]"
              />
              <button className="bg-[var(--color-border-dark)] hover:bg-[#32364a] text-xs px-3 py-1.5 rounded-md font-medium transition-colors">Show</button>
              <button className="bg-[var(--color-purple-accent)] hover:bg-[var(--color-purple-hover)] px-3 py-1.5 rounded-md text-xs font-medium transition-colors">Save</button>
            </div>
          </div>
          
          {/* Main Prompt Input Area */}
          <div className="flex flex-col gap-3">
            <textarea 
              placeholder="Describe a UI component..."
              className="w-full bg-transparent border border-[#3e4259] rounded-lg p-3 h-28 resize-none text-sm outline-none focus:border-[var(--color-purple-accent)] transition-colors text-white"
            ></textarea>
            <button className="w-full bg-[#5c3cfa] hover:bg-[#6b4eff] text-white font-medium py-2.5 rounded-lg text-sm transition-colors">
              Generate Component
            </button>
          </div>
          
          {/* Examples Section */}
          <div className="flex flex-col gap-3 mt-2">
            <p className="text-xs text-[var(--color-text-dim)] font-medium">Try an example:</p>
            <div className="flex flex-col gap-2">
              {[
                "A dark pricing card with monthly/annual toggle",
                "A user profile card with avatar and social links",
                "A notification toast with progress bar",
                "A login form with email and password",
                "A testimonial card with star ratings",
                "A stats dashboard card with charts"
              ].map((example, i) => (
                <button 
                  key={i}
                  className="text-left text-xs bg-[#161825] border border-[#232635] hover:border-[#3e4259] hover:bg-[#1a1d2d] p-3 rounded-md text-[var(--color-text-dim)] hover:text-[#d1d3e0] transition-all leading-relaxed"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-[var(--color-border-dark)]">
          <p className="text-[11px] text-[var(--color-text-dim)] opacity-70">
            Key stored locally in browser only
          </p>
        </div>
      </div>
      
      {/* CENTER PANEL */}
      <div className="flex-1 flex flex-col items-center justify-center bg-[var(--color-primary-bg)] relative">
      </div>
      
      {/* RIGHT PANEL (Gallery) */}
      <div className="w-[300px] shrink-0 border-l border-[var(--color-border-dark)] bg-[#0d0f17] flex flex-col items-center justify-center relative">
      </div>
      
    </div>
  );
}

export default App;

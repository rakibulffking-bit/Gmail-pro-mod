
import React, { useState, useEffect } from 'react';

interface GmailSimProps {
  onClose: () => void;
  onComplete: () => void;
}

const GmailSim: React.FC<GmailSimProps> = ({ onClose, onComplete }) => {
  const [step, setStep] = useState(0); // 0: Sign In, 1: Name, 2: Username, 3: Basic Info, 4: Password, 5: Privacy & Terms, 6: Done
  const [loading, setLoading] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    month: '',
    day: '',
    year: '',
    gender: ''
  });

  const handleNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    
    // Simulate network delay for a realistic feel
    setTimeout(() => {
      setLoading(false);
      if (step < 6) {
        setStep(step + 1);
      } else {
        onComplete();
        onClose();
      }
    }, 1200);
  };

  const handleCreateChoice = () => {
    setShowCreateMenu(false);
    setStep(1);
  };

  const renderHeader = (title: string, subtitle?: string) => (
    <div className="flex flex-col items-center mb-8 text-center animate-in fade-in slide-in-from-top-4 duration-500">
      <svg className="w-20 mb-6" viewBox="0 0 75 24" fill="none">
        <path d="M12.64 12.03V14.53H19.18C18.99 16.4 17.1 19.03 12.64 19.03C8.79 19.03 5.66 15.84 5.66 11.89C5.66 7.94 8.79 4.75 12.64 4.75C14.83 4.75 16.3 5.66 17.14 6.47L19.11 4.54C17.84 3.36 15.52 2.25 12.64 2.25C7.32 2.25 3 6.57 3 11.89C3 17.21 7.32 21.53 12.64 21.53C18.21 21.53 21.9 17.61 21.9 12.18C21.9 11.45 21.82 10.74 21.68 10.03H12.64V12.03Z" fill="#ffffff"/>
      </svg>
      <h1 className="text-3xl font-normal text-white mb-3">{title}</h1>
      {subtitle && <p className="text-base text-[#bdc1c6] px-4 leading-relaxed">{subtitle}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center font-sans overflow-auto select-none">
      <div className="w-full max-w-[480px] min-h-full flex flex-col p-6 pt-12 relative pb-24">
        
        {step === 0 && (
          <div className="animate-in fade-in duration-700">
            {renderHeader("Sign in", "Use your Google Account. The account will be added to this device and available to other Google apps.")}
            <div className="mt-4">
               <button className="text-[#8ab4f8] font-medium text-sm mb-10 hover:underline">Learn more about using your account</button>
               
               <div className="relative mb-4">
                  <input 
                    readOnly
                    className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2"
                    placeholder="Email or phone"
                  />
               </div>
               <button className="text-[#8ab4f8] font-medium text-sm mb-12 hover:underline">Forgot email?</button>

               <div className="relative inline-block">
                 <button 
                  onClick={() => setShowCreateMenu(!showCreateMenu)}
                  className="bg-[#1f1f1f] text-[#8ab4f8] px-4 py-3 rounded font-medium hover:bg-[#2d2d2d] transition-colors"
                 >
                   Create account
                 </button>

                 {showCreateMenu && (
                   <div className="absolute bottom-full left-0 mb-2 w-64 bg-[#2d2e30] rounded-lg shadow-2xl py-2 z-20 border border-[#3c4043] animate-in slide-in-from-bottom-2 duration-200">
                     <button onClick={handleCreateChoice} className="w-full text-left px-5 py-4 text-white hover:bg-[#3c4043] transition-colors text-sm">For my personal use</button>
                     <button onClick={handleCreateChoice} className="w-full text-left px-5 py-4 text-white hover:bg-[#3c4043] transition-colors text-sm border-t border-[#3c4043]">For work or my business</button>
                   </div>
                 )}
               </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleNext} className="animate-in fade-in duration-500">
            {renderHeader("Create a Google Account", "Enter your name")}
            <div className="space-y-6 mt-4">
              <input 
                required
                className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 transition-all"
                placeholder="First name"
                value={formData.firstName}
                onChange={e => setFormData({...formData, firstName: e.target.value})}
              />
              <input 
                className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 transition-all"
                placeholder="Last name (optional)"
                value={formData.lastName}
                onChange={e => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleNext} className="animate-in fade-in duration-500">
            {renderHeader("Choose your Gmail address", "Pick a Gmail address or create your own")}
            <div className="space-y-4 mt-4">
               <div className="relative">
                 <input 
                    required
                    className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 pr-24 transition-all"
                    placeholder="Create your own Gmail address"
                    value={formData.username}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9aa0a6] text-lg">@gmail.com</span>
               </div>
               <p className="text-xs text-[#9aa0a6] pl-2">You can use letters, numbers & periods</p>
            </div>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleNext} className="animate-in fade-in duration-500">
            {renderHeader("Basic information", "Enter your birthday and gender")}
            <div className="mt-8 space-y-6">
              <div className="grid grid-cols-3 gap-3">
                <div className="relative">
                  <select 
                    required
                    className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 appearance-none transition-all"
                    value={formData.month}
                    onChange={e => setFormData({...formData, month: e.target.value})}
                  >
                    <option value="" disabled>Mo...</option>
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <input 
                  required
                  placeholder="Day"
                  type="number"
                  className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 transition-all"
                  value={formData.day}
                  onChange={e => setFormData({...formData, day: e.target.value})}
                />
                <input 
                  required
                  placeholder="Year"
                  type="number"
                  className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 transition-all"
                  value={formData.year}
                  onChange={e => setFormData({...formData, year: e.target.value})}
                />
              </div>

              <div className="relative">
                 <select 
                  required
                  className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 appearance-none transition-all"
                  value={formData.gender}
                  onChange={e => setFormData({...formData, gender: e.target.value})}
                >
                  <option value="" disabled>Gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Rather not say</option>
                </select>
              </div>

              <button type="button" className="text-[#8ab4f8] text-sm font-medium hover:underline pt-2">Why we ask for your birthday and gender</button>
            </div>
          </form>
        )}

        {step === 4 && (
          <form onSubmit={handleNext} className="animate-in fade-in duration-500">
            {renderHeader("Create a strong password", "Create a strong password with a mix of letters, numbers and symbols")}
            <div className="mt-8 space-y-6">
              <div className="relative">
                <input 
                  required
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-black border border-[#3c4043] rounded-lg p-5 text-lg text-white outline-none focus:border-[#8ab4f8] focus:border-2 transition-all"
                  placeholder="Password"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
                <span className="absolute left-4 -top-3 bg-black px-1 text-sm text-[#8ab4f8]">Password</span>
              </div>
              
              <div className="flex items-center space-x-3 px-1">
                <input 
                  type="checkbox" 
                  id="showPass"
                  className="w-5 h-5 accent-[#8ab4f8] bg-black border-[#3c4043] rounded"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                <label htmlFor="showPass" className="text-[#e8eaed] text-sm">Show password</label>
              </div>
            </div>
          </form>
        )}

        {step === 5 && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
            {renderHeader("Privacy and Terms", "To create a Google Account, you'll need to agree to the Terms of Service below.")}
            <div className="bg-[#1e1e1e] rounded-xl p-5 mb-8 max-h-[350px] overflow-y-auto text-[#bdc1c6] text-sm leading-relaxed scrollbar-thin scrollbar-thumb-gray-700">
              <p className="mb-4">Data we process when you use Google:</p>
              <ul className="list-disc pl-5 space-y-3 mb-6">
                <li>When you set up a Google Account, we store information you give us like your name, email address, and telephone number.</li>
                <li>When you use Google services to do things like write a message in Gmail or comment on a YouTube video, we store the information you create.</li>
                <li>We process this data for the purposes described in our policy, including to help our services deliver more useful, customized content.</li>
              </ul>
              <p className="mb-4">Why we process it:</p>
              <p className="mb-4">We process this data for the purposes described in our policy, including to improve the quality of our services and develop new ones.</p>
              <p>By clicking "I agree", you confirm that your data will be processed as described above and in the Privacy Policy.</p>
            </div>
            
            <div className="flex items-center space-x-3 px-1 mb-8">
              <input 
                type="checkbox" 
                id="agreeCheck"
                className="w-6 h-6 accent-[#8ab4f8] bg-black border-[#3c4043] rounded cursor-pointer"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
              />
              <label htmlFor="agreeCheck" className="text-white text-sm cursor-pointer select-none">I agree to the Google Terms of Service and Privacy Policy</label>
            </div>

            <div className="flex justify-end">
              <button 
                disabled={!agreed || loading}
                onClick={() => handleNext()}
                className={`bg-[#8ab4f8] hover:bg-[#aecbff] text-[#202124] px-10 py-3 rounded-lg font-bold text-lg transition-all shadow-lg ${(!agreed || loading) ? 'opacity-40 cursor-not-allowed' : 'active:scale-95'}`}
              >
                {loading ? 'Processing...' : 'I agree'}
              </button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="text-center py-20 animate-in fade-in zoom-in duration-1000">
            <div className="inline-block p-8 rounded-full bg-[#1e1e1e] text-[#34a853] mb-8 border-4 border-[#34a853]/20">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl font-normal text-white mb-6">Successful!</h2>
            <p className="text-[#bdc1c6] text-xl mb-12 max-w-[300px] mx-auto leading-relaxed">Your new account <strong>{formData.username}@gmail.com</strong> has been created successfully.</p>
            <button 
              onClick={() => { onComplete(); onClose(); }}
              className="bg-[#8ab4f8] text-[#202124] px-16 py-4 rounded-xl font-bold text-xl hover:bg-[#aecbff] transition-all shadow-[0_4px_20px_rgba(138,180,248,0.3)]"
            >
              Continue to Dashboard
            </button>
          </div>
        )}

        {/* Footer Buttons for general steps */}
        {step > 0 && step < 5 && (
          <div className="mt-auto pt-10 flex items-center justify-between sticky bottom-6 left-0 right-0 bg-black/80 backdrop-blur-md pb-4 z-10">
            <button 
              type="button"
              disabled={loading}
              onClick={() => step === 1 ? setStep(0) : setStep(step - 1)}
              className="text-[#8ab4f8] font-medium hover:bg-[#1f1f1f] px-6 py-3 rounded-lg transition-colors disabled:opacity-30"
            >
              Back
            </button>
            <button 
              type="submit"
              onClick={(e) => handleNext(e)}
              disabled={loading}
              className={`bg-[#8ab4f8] hover:bg-[#aecbff] text-[#202124] px-10 py-3 rounded-lg font-bold transition-all min-w-[120px] flex items-center justify-center shadow-lg ${loading ? 'opacity-70 cursor-not-allowed' : 'active:scale-95'}`}
            >
              {loading ? (
                <svg className="animate-spin h-6 w-6 text-current" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : 'Next'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default GmailSim;

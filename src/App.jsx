import React, { useState } from 'react';
import { Hash, Shield, Send, UserCircle } from 'lucide-react';

export default function App() {
  const [messages, setMessages] = useState([
  { id: 1, user: 'System', text: 'Welcome to Nexora.' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), user: 'Founder', text: input }]);
    setInput('');
  };

  return (
    <div className="flex h-screen bg-[#313338] text-[#dbdee1] overflow-hidden">
      {/* SERVER BAR - Deep Red Shield */}
      <div className="w-16 bg-[#1e1f22] flex flex-col items-center py-3">
        <div className="w-12 h-12 bg-red-800 rounded-2xl flex items-center justify-center text-white cursor-pointer hover:rounded-xl transition-all shadow-lg">
          <Shield size={28} />
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col">
        <div className="h-12 flex items-center px-4 border-b border-[#1f2023] shadow-sm font-bold text-white uppercase tracking-wider">
          <Hash size={20} className="text-[#80848e] mr-2" /> Nexora-Main
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(m => (
            <div key={m.id} className="flex space-x-4">
              {/* Profile Icon - Dark Red Gradient */}
              <div className="w-10 h-10 bg-gradient-to-tr from-red-900 to-red-700 rounded-full flex items-center justify-center text-white">
                <UserCircle size={24} />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-white">{m.user}</span>
                  <span className="text-[10px] bg-red-800 text-white px-1 rounded font-bold">FOUNDER</span>
                </div>
                <p className="text-[#dbdee1]">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <form onSubmit={sendMessage} className="p-4">
          <div className="bg-[#383a40] rounded-lg px-4 py-2 flex items-center border border-transparent focus-within:border-red-800 transition-all">
            <input 
              className="bg-transparent w-full outline-none py-2 text-[#dbdee1]" 
              placeholder="Message #Nexora"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="text-red-700 hover:text-red-500 transition-colors">
              <Send size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
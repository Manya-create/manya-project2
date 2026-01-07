
import React from 'react';
import { WASTE_KNOWLEDGE_BASE } from '../constants';

interface SidebarProps {
  onSelectTopic: (topic: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelectTopic }) => {
  return (
    <aside className="w-full md:w-80 bg-emerald-900 text-emerald-50 h-full p-6 flex flex-col overflow-y-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-emerald-500 p-2 rounded-lg">
          <i className="fas fa-recycle text-xl"></i>
        </div>
        <h1 className="text-xl font-bold tracking-tight">EcoExplain</h1>
      </div>

      <nav className="flex-1 space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3">Quick Topics</h3>
          <ul className="space-y-2">
            {WASTE_KNOWLEDGE_BASE.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onSelectTopic(item.title)}
                  className="w-full text-left px-3 py-2 rounded-md hover:bg-emerald-800 transition-colors text-sm flex items-center gap-2"
                >
                  <i className="fas fa-chevron-right text-[10px] opacity-50"></i>
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-emerald-800/50 p-4 rounded-xl border border-emerald-700">
          <h3 className="text-sm font-semibold mb-2">Bot Rules</h3>
          <ul className="text-xs space-y-2 opacity-80 list-disc pl-4">
            <li>Answers waste queries</li>
            <li>Explains processes</li>
            <li>No pickups/complaints</li>
            <li>Grounded in guidelines</li>
          </ul>
        </div>
      </nav>

      <div className="mt-8 pt-6 border-t border-emerald-800 text-[10px] opacity-50 flex flex-col gap-1">
        <p>© 2024 EcoExplain AI</p>
        <p>Sustainable Living Assistant</p>
      </div>
    </aside>
  );
};

export default Sidebar;

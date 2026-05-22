import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { AcademyView } from './views/AcademyView';
import { DashboardView } from './views/DashboardView';
import { DiaryView } from './views/DiaryView';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="flex h-screen w-full font-sans bg-background text-on-background overflow-hidden selection:bg-secondary-container/30">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="ml-64 flex-1 h-screen flex flex-col relative w-[calc(100%-16rem)]">
         {currentView === 'dashboard' && <DashboardView />}
         {currentView === 'academy' && <AcademyView />}
         {currentView === 'diary' && <DiaryView />}
         
         {/* Simple fallback for other nav items */}
         {['ai', 'scanner', 'simulator', 'evolution', 'alerts'].includes(currentView) && (
            <div className="flex-1 flex items-center justify-center bg-background border-outline-variant">
              <div className="text-center">
                 <h2 className="text-headline-lg font-bold text-on-surface mb-2 capitalize">{currentView} Module</h2>
                 <p className="text-on-surface-variant">This module is currently in development.</p>
              </div>
            </div>
         )}
      </main>
    </div>
  );
}

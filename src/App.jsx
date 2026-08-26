import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { TopicPage } from './pages/TopicPage';
import { FinalQuizPage } from './pages/FinalQuizPage';

export function App() {
  return (
    <ProgressProvider>
      <Router>
        <div className="min-h-screen flex flex-col justify-between selection:bg-yellow-400 selection:text-slate-950">
          <div>
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/topic/:topicId" element={<TopicPage />} />
                <Route path="/final-quiz" element={<FinalQuizPage />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </Router>
    </ProgressProvider>
  );
}

export default App;

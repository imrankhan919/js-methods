import React, { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export function ProgressProvider({ children }) {
  // Explored cards tracking
  const [exploredCards, setExploredCards] = useState(() => {
    try {
      const saved = localStorage.getItem('jsmethods_explored_cards');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Quiz scores tracking
  const [quizScores, setQuizScores] = useState(() => {
    try {
      const saved = localStorage.getItem('jsmethods_quiz_scores');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Dark/Light Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('jsmethods_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  // Sync theme class on <html> root element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem('jsmethods_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Sync explored cards with localStorage
  useEffect(() => {
    localStorage.setItem('jsmethods_explored_cards', JSON.stringify(exploredCards));
  }, [exploredCards]);

  // Sync quiz scores with localStorage
  useEffect(() => {
    localStorage.setItem('jsmethods_quiz_scores', JSON.stringify(quizScores));
  }, [quizScores]);

  const markCardExplored = (cardId) => {
    if (!exploredCards.includes(cardId)) {
      setExploredCards((prev) => [...prev, cardId]);
    }
  };

  const saveQuizScore = (topicId, scorePercentage) => {
    setQuizScores((prev) => ({
      ...prev,
      [topicId]: Math.max(prev[topicId] || 0, scorePercentage)
    }));
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const resetProgress = () => {
    setExploredCards([]);
    setQuizScores({});
    localStorage.removeItem('jsmethods_explored_cards');
    localStorage.removeItem('jsmethods_quiz_scores');
  };

  return (
    <ProgressContext.Provider
      value={{
        exploredCards,
        quizScores,
        isDarkMode,
        markCardExplored,
        saveQuizScore,
        toggleTheme,
        resetProgress
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);

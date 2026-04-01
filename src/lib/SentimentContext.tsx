import React, { createContext, useContext, useState, useEffect } from 'react';
import { analyzeReview, type AnalysisResult } from './gemini';

interface HistoryItem extends AnalysisResult {
  text: string;
  timestamp: string;
  id: string;
}

interface SentimentContextType {
  history: HistoryItem[];
  analyze: (text: string) => Promise<AnalysisResult>;
  isAnalyzing: boolean;
  currentResult: AnalysisResult | null;
  clearHistory: () => void;
  submitFeedback: (resultId: string, isCorrect: boolean) => Promise<void>;
}

const SentimentContext = createContext<SentimentContextType | undefined>(undefined);

export function SentimentProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sentix_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    } else {
      // Initialize with static sample data
      const sampleData: HistoryItem[] = [
        {
          id: '1',
          text: "The new update is absolutely fantastic! The speed is incredible.",
          sentiment: "Positive",
          confidence: 0.98,
          emotion: "joy",
          sarcasm: false,
          language: "English",
          aspects: [{ aspect: "performance", sentiment: "Positive" }, { aspect: "features", sentiment: "Positive" }],
          insights: {
            pros: ["Fast performance", "Great new features"],
            cons: [],
            summary: "Users are loving the speed of the new update.",
            actionable: "Continue optimizing for speed in future releases."
          },
          chatbotResponse: "That's great to hear! We've worked hard on the performance.",
          timestamp: new Date(Date.now() - 3600000 * 24).toISOString()
        },
        {
          id: '2',
          text: "I'm having some trouble with the login screen. It keeps crashing.",
          sentiment: "Negative",
          confidence: 0.92,
          emotion: "frustration",
          sarcasm: false,
          language: "English",
          aspects: [{ aspect: "stability", sentiment: "Negative" }, { aspect: "UI", sentiment: "Negative" }],
          insights: {
            pros: [],
            cons: ["Frequent crashes", "Login issues"],
            summary: "Critical stability issues reported on the login screen.",
            actionable: "Prioritize fixing the login crash in the next patch."
          },
          chatbotResponse: "I'm sorry to hear that. Our team is looking into the crash reports.",
          timestamp: new Date(Date.now() - 3600000 * 12).toISOString()
        },
        {
          id: '3',
          text: "The price is okay, but the delivery took forever.",
          sentiment: "Neutral",
          confidence: 0.75,
          emotion: "neutral",
          sarcasm: false,
          language: "English",
          aspects: [{ aspect: "price", sentiment: "Positive" }, { aspect: "delivery", sentiment: "Negative" }],
          insights: {
            pros: ["Competitive pricing"],
            cons: ["Slow delivery times"],
            summary: "Mixed feedback regarding price and delivery speed.",
            actionable: "Review delivery logistics to improve turnaround times."
          },
          chatbotResponse: "Thanks for the feedback. We're working on improving our delivery speed.",
          timestamp: new Date(Date.now() - 3600000 * 6).toISOString()
        }
      ];
      setHistory(sampleData);
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('sentix_history', JSON.stringify(history));
  }, [history]);

  const analyze = async (text: string) => {
    setIsAnalyzing(true);
    try {
      const res = await analyzeReview(text);
      const newItem: HistoryItem = {
        ...res,
        text,
        timestamp: new Date().toISOString(),
        id: crypto.randomUUID()
      };
      setHistory(prev => [newItem, ...prev]);
      setCurrentResult(res);
      return res;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('sentix_history');
  };

  const submitFeedback = async (resultId: string, isCorrect: boolean) => {
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resultId, isCorrect, timestamp: new Date().toISOString() }),
      });
    } catch (error) {
      console.error("Feedback submission failed:", error);
    }
  };

  return (
    <SentimentContext.Provider value={{ history, analyze, isAnalyzing, currentResult, clearHistory, submitFeedback }}>
      {children}
    </SentimentContext.Provider>
  );
}

export function useSentiment() {
  const context = useContext(SentimentContext);
  if (context === undefined) {
    throw new Error('useSentiment must be used within a SentimentProvider');
  }
  return context;
}

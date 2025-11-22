import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const PollContext = createContext();

export const usePoll = () => useContext(PollContext);

export const PollProvider = ({ children }) => {
  const [polls, setPolls] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    try {
      const res = await fetch(`${API_URL}/polls`);
      const data = await res.json();
      setPolls(data);
    } catch (error) {
      console.error('Failed to fetch polls:', error);
    }
  };

  const createPoll = async (question, options) => {
    try {
      const res = await fetch(`${API_URL}/polls`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, options })
      });
      const data = await res.json();
      await fetchPolls(); // Refresh list
      return data.id;
    } catch (error) {
      console.error('Failed to create poll:', error);
    }
  };

  const getPoll = (id) => polls.find(p => p.id === id);

  const votePoll = async (pollId, optionId) => {
    try {
      const res = await fetch(`${API_URL}/polls/${pollId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ optionId })
      });
      if (res.ok) {
        await fetchPolls(); // Refresh to get latest votes
      }
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  return (
    <PollContext.Provider value={{ polls, createPoll, getPoll, votePoll }}>
      {children}
    </PollContext.Provider>
  );
};

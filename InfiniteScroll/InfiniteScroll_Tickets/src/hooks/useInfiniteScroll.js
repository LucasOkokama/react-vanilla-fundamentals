import { useEffect, useState, useRef, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { fetchNewTickets } from '../services/fetchTicketService';

export const useInfiniteScroll = () => {
  const [tickets, setTickes] = useState([]);
  const [lastTicketIndex, setLastTicketIndex] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadTickets = useCallback(async (lastIndex, limit) => {
    setLoading(true);
    const { data, lastIndexReturned } = await fetchNewTickets(lastIndex, limit);
    setTickes(prev => [...prev, ...data]);
    setLastTicketIndex(lastIndexReturned);
    setLoading(false);
  }, []);

  const getTickets = () => {
    if (!loading) {
      loadTickets(lastTicketIndex, 8);
    }
  };

  useEffect(() => {
    loadTickets(lastTicketIndex, 12);
  }, []);

  return {
    tickets,
    getTickets,
  };
};

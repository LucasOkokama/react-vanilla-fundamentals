import { useCallback, useEffect, useState } from 'react';
import { fetchNewChatMessage } from '../services/fetchChatMessageService';

export const useInfiniteScroll = () => {
  const INITIAL_INDEX = 10000;
  const [chatMessages, setChatMessages] = useState([]);
  const [lastChatMessageIndex, setLastChatMessageIndex] = useState(-1);
  const [firstItemIndex, setFirstItemIndex] = useState(INITIAL_INDEX);
  const [loading, setLoading] = useState(false);

  const loadChatMessages = useCallback(async (lastIndex, limit) => {
    setLoading(true);
    const { data, lastIndexReturned } = await fetchNewChatMessage(
      lastIndex,
      limit
    );
    setChatMessages(prev => [...data, ...prev]);
    setFirstItemIndex(prev => prev - data.length);
    setLastChatMessageIndex(lastIndexReturned);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadChatMessages(lastChatMessageIndex, 10);
  }, []);

  const getChatMessages = () => {
    if (!loading) {
      loadChatMessages(lastChatMessageIndex, 6);
    }
  };

  return {
    chatMessages,
    getChatMessages,
    firstItemIndex,
    loading,
  };
};

import chatMessage from '../data/chat';

export const fetchNewChatMessage = async (lastChatMessageIndex, limit = 6) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const start = Math.max(
        0,
        (lastChatMessageIndex === -1
          ? chatMessage.length
          : lastChatMessageIndex) - limit
      );
      const newChatMessages = chatMessage.slice(
        start,
        lastChatMessageIndex === -1 ? chatMessage.length : lastChatMessageIndex
      );

      resolve({
        status: 200,
        data: newChatMessages,
        lastIndexReturned: start,
      });
    }, 2000);
  });
};

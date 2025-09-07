import { Virtuoso } from 'react-virtuoso';
import LazyUnloadChatMessage from './LazyUnloadChatMessage';
import '../styles/loader.css';
import '../styles/chat-list/chat-message-list-scrollbar.css';

const LoadingHeader = ({ loading }) => {
  return (
    <div
      style={{
        margin: '10px 0 22px 0',
        display: 'flex',
        justifyContent: 'center',
        visibility: loading ? 'visible' : 'hidden',
      }}
    >
      <div className="loader"></div>
    </div>
  );
};

const ChatMessageList = ({
  chatMessages,
  getChatMessages,
  firstItemIndex,
  loading,
}) => {
  return (
    <div
      style={{
        padding: '8px 14px 8px 0',
      }}
    >
      <LoadingHeader loading={loading} />

      <Virtuoso
        className="chat-message-list-container"
        style={{ height: '425px', width: '100%' }}
        data={chatMessages}
        firstItemIndex={firstItemIndex}
        initialTopMostItemIndex={chatMessages.length - 1}
        itemContent={(index, chatMessage) => (
          <LazyUnloadChatMessage
            chatMessage={chatMessage}
            previousMessageOwner={
              chatMessages[index - firstItemIndex - 1] || null
            }
            nextMessageOwner={chatMessages[index - firstItemIndex + 1] || null}
          />
        )}
        startReached={() => getChatMessages()}
      />
    </div>
  );
};

export default ChatMessageList;

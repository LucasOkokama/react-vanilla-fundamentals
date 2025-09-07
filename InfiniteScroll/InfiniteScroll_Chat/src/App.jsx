import './styles/loader.css';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import ChatMessageList from './components/ChatMessagesList';

function App() {
  const { chatMessages, getChatMessages, firstItemIndex, loading } =
    useInfiniteScroll();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '0px',
      }}
    >
      <div
        style={{
          minWidth: '650px',
          maxWidth: '675px',
          width: '100%',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            width: 'fit-content',
            display: 'inline-block',
            marginBottom: '20px',
          }}
        >
          Infinite Scroll do CHAT
        </h1>

        <ChatMessageList
          chatMessages={chatMessages}
          getChatMessages={getChatMessages}
          firstItemIndex={firstItemIndex}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;

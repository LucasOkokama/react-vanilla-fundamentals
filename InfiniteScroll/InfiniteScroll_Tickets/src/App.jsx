import './styles/loader.css';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import TicketList from './components/TicketList';

function App() {
  const { tickets, getTickets } = useInfiniteScroll();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '60px',
      }}
    >
      <div
        style={{
          minWidth: '600px',
          maxWidth: '650px',
          width: '100%',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            width: 'fit-content',
            display: 'inline-block',
            marginBottom: '55px',
          }}
        >
          Infinite Scroll [TICKETS]
        </h1>

        <TicketList tickets={tickets} getTickets={getTickets} />
      </div>
    </div>
  );
}

export default App;

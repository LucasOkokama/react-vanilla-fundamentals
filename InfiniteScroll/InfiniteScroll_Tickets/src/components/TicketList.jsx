import { useState } from 'react';
import { FixedSizeList as List } from 'react-window';
import LazyUnloadTicket from './LazyUnloadTicket';
import '../styles/ticket-list/ticket-list-scrollbar.css';
import '../styles/ticket-list/ticket-list-section.css';

const TicketList = ({ tickets, getTickets }) => {
  const ITEM_HEIGHT = 95;

  const [selectedTickets, setSelectedTickets] = useState({});

  const handleCheckboxChange = ticketId => {
    setSelectedTickets(prev => ({
      ...prev,
      [ticketId]: !prev[ticketId],
    }));
  };

  const resetCheckboxValues = () => {
    setSelectedTickets({});
  };

  const Row = ({ index, style }) => {
    const ticket = tickets[index];
    return (
      <div style={style}>
        <LazyUnloadTicket
          ticket={ticket}
          isSelected={selectedTickets[ticket.codigo.replace('#', '')]}
          onCheckboxChange={handleCheckboxChange}
        />
      </div>
    );
  };

  const handleItemsRendered = ({ visibleStopIndex }) => {
    if (visibleStopIndex === tickets.length - 1) getTickets();
  };

  return (
    <div
      className="tickts-list-section"
      style={{
        padding: '8px 14px 8px 0',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <h2>Tickets Marcados</h2>
        <button
          id="tickets-list-desmarcar-button"
          onClick={resetCheckboxValues}
        >
          Desmarcar
        </button>
      </div>

      <List
        className="tickets-list-container"
        height={480}
        itemCount={tickets.length}
        itemSize={ITEM_HEIGHT}
        width={'100%'}
        onItemsRendered={handleItemsRendered}
      >
        {Row}
      </List>
    </div>
  );
};

export default TicketList;

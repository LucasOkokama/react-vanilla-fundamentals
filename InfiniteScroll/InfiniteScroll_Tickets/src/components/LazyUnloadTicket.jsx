import '../styles/ticket-list/checkbox.css';
import '../styles/ticket-list/ticket-card.css';

const LazyUnloadTicket = ({ ticket, isSelected, onCheckboxChange }) => {
  const id = ticket.codigo.replace('#', '');

  const handleCheckboxClick = () => {
    onCheckboxChange(id);
  };

  const { dias, horas, minutos } = ticket.tempoRestante;

  return (
    <div className="ticket-wrapper">
      <div className="ticket-card">
        <div
          className="ticket-checkbox-container"
          style={{ marginRight: '16px' }}
        >
          <input
            type="checkbox"
            id={`${id}-radio`}
            value={ticket.codigo}
            checked={isSelected}
            onChange={handleCheckboxClick}
          />
          <label htmlFor={`${id}-radio`} className="checkbox-circle">
            <span id={`${id}-dot`} className="checkbox-circle"></span>
          </label>
        </div>

        <div className="ticket-content">
          <div className="ticket-info-left">
            <div className="ticket-code-system">
              <b>{ticket.codigo}</b>
              <span className="ticket-system">{ticket.sistema}</span>
            </div>
            <div className="ticket-title">{ticket.titulo}</div>
          </div>

          <div className="ticket-info-right">
            <div className="ticket-meta">
              <span className="ticket-time">
                Tempo restante:
                <span style={{ marginLeft: '0.5rem' }}>
                  {dias && `${dias}d `}
                  {horas && `${horas}h `}
                  {minutos && `${minutos}m`}
                </span>
              </span>
              <span className="ticket-letra">{ticket.letra}</span>
            </div>
            <div>{ticket.etapa}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LazyUnloadTicket;

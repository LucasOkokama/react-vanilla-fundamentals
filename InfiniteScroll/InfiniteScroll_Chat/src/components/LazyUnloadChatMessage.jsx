import '../styles/chat-list/chat-message-card.css';
import jefersonPfp from '../assets/jeferson.jpg';
import natanaelPfp from '../assets/natanael.jpg';

const avatarMap = {
  '@jeferson.ponifra': jefersonPfp,
  '@natanael.azevedo': natanaelPfp,
};

const LazyUnloadChatMessage = ({
  chatMessage,
  previousMessageOwner,
  nextMessageOwner,
}) => {
  const { sentDate, account, user, message } = chatMessage;

  const formatTime = date =>
    new Date(date).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

  const formatDate = date =>
    new Date(date)
      .toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
      .replace(/^\d+ de (\w)/, (_, p1) => _.replace(p1, p1.toUpperCase()));

  const sameDate = (d1, d2) => {
    const a = new Date(d1),
      b = new Date(d2);
    return a.toDateString() === b.toDateString();
  };

  const renderMessage = () => {
    switch (message.type) {
      case 'text':
        return <p className="chat-text">{message.value}</p>;
      case 'image':
        return (
          <img src={`/${message.value}`} className="chat-image" alt="msg" />
        );
      case 'file':
        return (
          <a
            href={`/${message.value}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            meu arquivo
          </a>
        );
      default:
        return null;
    }
  };

  const prevSameUser = previousMessageOwner?.account === account;
  const nextSameUser = nextMessageOwner?.account === account;
  const prevAndActualSameDate = sameDate(
    previousMessageOwner?.sentDate,
    sentDate
  );

  return (
    <div>
      {!prevAndActualSameDate && (
        <div className="message-date-container">
          <span className="message-date-divisor" />
          <span className="message-date">{formatDate(sentDate)}</span>
          <span className="message-date-divisor" />
        </div>
      )}
      <div
        className={`chat-message
          ${account === '@natanael.azevedo' ? 'chat-message--reverse' : ''}
          ${
            prevSameUser || !prevAndActualSameDate
              ? ''
              : 'chat-message--differente-date-spaced'
          }`}
      >
        <div className="chat-avatar">
          {!prevSameUser && avatarMap[account] && (
            <img src={avatarMap[account]} alt={user} />
          )}
        </div>

        <div
          className={`chat-card
            ${
              prevSameUser
                ? 'chat-card-top-padding--middlelast'
                : 'chat-card-top-padding--first'
            }
            ${!nextSameUser ? 'chat-card-bottom-padding--last' : ''}
            ${!prevSameUser ? 'chat-card-border-round--first' : ''}
            ${!nextSameUser ? 'chat-card-border-round--last' : ''}`}
        >
          {!prevSameUser && (
            <div className="chat-header">
              <b>
                <span>{user}</span>
              </b>
              <span>{account}</span>
              <span>{formatTime(sentDate)}</span>
            </div>
          )}
          <div className="chat-content">{renderMessage()}</div>
        </div>
      </div>
    </div>
  );
};

export default LazyUnloadChatMessage;

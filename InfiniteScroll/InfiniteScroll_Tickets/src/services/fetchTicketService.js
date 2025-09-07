import tickets from '../data/tickets';

export const fetchNewTickets = async (lastTicketIndex, limit = 10) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newTickets = tickets.slice(
        lastTicketIndex + 1,
        lastTicketIndex + 1 + limit
      );

      resolve({
        status: 200,
        data: newTickets,
        lastIndexReturned: lastTicketIndex + newTickets.length,
      });
    }, 2000);
  });
};

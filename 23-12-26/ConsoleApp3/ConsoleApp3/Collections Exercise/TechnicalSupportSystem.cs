using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Collections_Exercise
{
    internal class Ticket
    {
        public int TicketId { get; set; }
        public string Description { get; set; }
        public bool Status { get; set; }

        public Ticket(int id, string description)
        {
            TicketId = id;
            Description = description;
            Status = false;
        }
    }

    internal class TechnicalSupportSystem
    {
        private readonly Queue<Ticket> tickets;
        private readonly Stack<Ticket> resolvedTickets;
        private int currentId;

        public Ticket? MostRecentlyResolvedTicket
        {
            get
            {
                if(resolvedTickets.Count != 0)
                {
                    return resolvedTickets.Peek();
                }
                else
                {
                    return null;
                }
            }
        }

        public int PendingTicketsCount
        {
            get
            {
                return tickets.Count;
            }
        }

        public int ResolvedTicketsCount
        {
            get
            {
                return resolvedTickets.Count;
            }
        }

        public TechnicalSupportSystem()
        {
            resolvedTickets = new Stack<Ticket>();
            tickets = new Queue<Ticket>();

            tickets.Enqueue(new Ticket(101, "Password reset"));
            tickets.Enqueue(new Ticket(102, "Network issue"));
            tickets.Enqueue(new Ticket(103, "Software installation"));
            tickets.Enqueue(new Ticket(104, "Printer issue"));
            tickets.Enqueue(new Ticket(105, "Email configuration"));

            currentId = 105;
        }

        public int AddTicket(string description)
        {
            currentId++;
            tickets.Enqueue(new Ticket(currentId, description));
            return currentId;
        }

        public int ProcessTicket()
        {
            if (PendingTicketsCount == 0) return -1;

            Ticket ticket = tickets.Dequeue();
            ticket.Status = true;
            resolvedTickets.Push(ticket);

            return ticket.TicketId;
        }

        public void DisplayPendingTickets()
        {
            foreach(Ticket ticket in tickets)
            {
                Console.WriteLine($"{ticket.TicketId}: {ticket.Description}");
            }
        }

        public bool ReopenMostRecentlyResolvedTicket()
        {
            if (ResolvedTicketsCount == 0) return false;

            Ticket ticket = resolvedTickets.Pop();
            ticket.Status = false;
            tickets.Enqueue(ticket);

            return true;
        }
    }
}

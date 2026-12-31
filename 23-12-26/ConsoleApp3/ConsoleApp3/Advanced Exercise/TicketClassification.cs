using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Advanced_Exercise
{
    internal class SupportTicket
    {
        public int TicketId { get; set; }
        public string Description { get; set; }
        public int Priority { get; set; }
        public bool Status { get; set; }

        public SupportTicket(int ticketId, string description, int priority, bool status)
        {
            TicketId = ticketId;
            Description = description;
            Priority = priority;
            Status = status;
        }
    }

    internal class TicketClassification
    {
        public readonly List<SupportTicket> tickets;

        public TicketClassification()
        {
            tickets = new List<SupportTicket>()
            {
                new SupportTicket(1, "Network issue", 1, false),
                new SupportTicket(2, "Software installation", 3, true),
                new SupportTicket(3, "Software update", 4, false),
                new SupportTicket(4, "Access request", 3, false),
                new SupportTicket(5, "Laptop issue", 2, true)
            };
        }

        public void Demonstrate()
        {
            foreach(SupportTicket ticket in tickets)
            {
                switch (ticket)
                {
                    case SupportTicket { Description: string description, Priority: 1, Status: false }:
                        Console.WriteLine($"{description}: Special Ticket");
                        break;

                    case SupportTicket { Description: string description, Status: bool status, Priority: 1 }:
                        Console.WriteLine($"{description}: Critical/{status}");
                        break;

                    case SupportTicket { Description: string description, Status: bool status, Priority: 2 }:
                        Console.WriteLine($"{description}: High/{status}");
                        break;

                    case SupportTicket { Description: string description, Status: bool status, Priority: 3 }:
                        Console.WriteLine($"{description}: Medium/{status}");
                        break;

                    case SupportTicket { Description: string description, Status: bool status, Priority: 4 }:
                        Console.WriteLine($"{description}: Low/{status}");
                        break;

                    case null:
                        Console.WriteLine("Missing Ticket");
                        break;
                }
            }
        }
    }
}

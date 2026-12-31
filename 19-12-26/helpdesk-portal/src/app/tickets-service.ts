import { Service } from '@angular/core';

export interface Ticket {
    id: number;
    issue: string;
    department: string;
    priority: string;
    status: string;
    account: string;
}

export interface Summary {
    total: number;
    open: number;
    resolved: number;
}

@Service()
export class TicketsService {
    private tickets: Ticket[] = [
        {
            id: 101,
            issue: 'Laptop not working',
            department: 'IT',
            priority: 'High',
            status: 'Resolved',
            account: 'user'
        },
        {
            id: 102,
            issue: 'VPN connection failed',
            department: 'Finance',
            priority: 'High',
            status: 'Resolved',
            account: 'Jane Smith'
        },
        {
            id: 103,
            issue: 'Password reset',
            department: 'HR',
            priority: 'Low',
            status: 'Resolved',
            account: 'Alice Johnson'
        },
        {
            id: 104,
            issue: 'Printer not responding',
            department: 'HR',
            priority: 'Medium',
            status: 'Open',
            account: 'Bob Brown'
        },
        {
            id: 105,
            issue: 'Software installation',
            department: 'IT',
            priority: 'Low',
            status: 'Resolved',
            account: 'user'
        },
        {
            id: 106,
            issue: 'Email access issue',
            department: 'Finance',
            priority: 'Medium',
            status: 'Open',
            account: 'David Wilson'
        }
    ];

    getTickets(): Ticket[] {
        return this.tickets;
    }

    getTicket(id: number): Ticket | undefined {
        return this.tickets.find(ticket => ticket.id === id);
    }

    getUserTickets(account: string): Ticket[] {
        return this.tickets.filter(ticket => ticket.account === account);
    }

    getSummary(): Summary {
        let open = 0;
        let resolved = 0;

        for(const ticket of this.tickets) {
            if(ticket.status === 'Open') {
                open++;
            } else if(ticket.status === 'Resolved') {
                resolved++;
            }
        }

        return { total: open + resolved, open, resolved };
    }

    resolveTicket(id: number): void {
        for(const ticket of this.tickets) {
            if(ticket.id === id) {
                ticket.status = 'Resolved';
                break;
            }
        }
    }
}
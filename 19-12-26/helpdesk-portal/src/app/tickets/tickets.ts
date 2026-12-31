import { Component, computed, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Ticket } from '../tickets-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  route = inject(ActivatedRoute);
  tickets: Ticket[] = this.route.snapshot.data['tickets'];

  priority = signal('All');

  filteredTickets = computed(() => {
    if (this.priority() === 'All') {
      return this.tickets;
    }
    return this.tickets.filter(ticket => ticket.priority === this.priority());
  });
}

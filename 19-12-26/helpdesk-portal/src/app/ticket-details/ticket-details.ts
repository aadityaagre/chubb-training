import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TicketsService } from '../tickets-service';
import { Auth } from '../auth';

@Component({
  imports: [RouterLink],
  selector: 'app-ticket-details',
  styleUrl: './ticket-details.css',
  templateUrl: './ticket-details.html',
})
export class TicketDetails {
  ticket = inject(ActivatedRoute).snapshot.data['ticket'];
  auth = inject(Auth);
  ticketsService = inject(TicketsService);

  status = signal(this.ticket?.status);

  resolve(id: number) {
    this.ticketsService.resolveTicket(id);
    this.status.set('Resolved');
  }
}

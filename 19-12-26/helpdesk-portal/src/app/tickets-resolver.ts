import { ResolveFn } from '@angular/router';
import { Auth } from './auth';
import { inject } from '@angular/core';
import { TicketsService } from './tickets-service';
import type { Ticket } from './tickets-service';

export const ticketsResolver: ResolveFn<Ticket[]> = (route, state) => {
  const auth = inject(Auth);
  const ticketsService = inject(TicketsService);

  if(auth.isLoggedIn() && auth.role() === 'Admin') {
    return ticketsService.getTickets();
  }

  return ticketsService.getUserTickets(auth.username());
};

import { ResolveFn } from '@angular/router';
import { Ticket, TicketsService } from './tickets-service';
import { inject } from '@angular/core';

export const detailsResolver: ResolveFn<Ticket | undefined> = (route, state) => {
  const ticketsService = inject(TicketsService);

  const id = Number(route.paramMap.get('id'));
  return ticketsService.getTicket(id);
};

import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import type { Summary } from './tickets-service';
import { TicketsService } from './tickets-service';

export const summaryResolver: ResolveFn<Summary> = (route, state) => {
  const ticketsService = inject(TicketsService);
  return ticketsService.getSummary();
};

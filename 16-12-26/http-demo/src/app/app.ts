import { Component } from '@angular/core';
import { UserSearch } from './user-search/user-search';

@Component({
  imports: [UserSearch],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}

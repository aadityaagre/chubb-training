import { Component, inject } from '@angular/core';
import { PoliciesRepo } from '../policies-repo';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-policies',
  styleUrl: './policies.css',
  templateUrl: './policies.html',
})
export class Policies {
  policiesRepo = inject(PoliciesRepo);

  policies = this.policiesRepo.getPolicies();
}

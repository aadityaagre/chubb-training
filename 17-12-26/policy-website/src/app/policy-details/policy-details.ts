import { Component, inject, signal } from '@angular/core';
import { PoliciesRepo, Policy } from '../policies-repo';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-policy-details',
  styleUrl: './policy-details.css',
  templateUrl: './policy-details.html',
})
export class PolicyDetails {
  policiesRepo = inject(PoliciesRepo);

  policy = signal<Policy | undefined>(undefined);

  router = inject(Router);
  route = inject(ActivatedRoute);

  updatePolicy(policyId: number) {
    this.policy.set(this.policiesRepo.getPolicyById(policyId));
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.updatePolicy(Number(params.get('id')));
    });
  }
}

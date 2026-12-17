import { Service } from '@angular/core';

export interface Policy {
    id: number;
    name: string;
    description: string;
}

@Service()
export class PoliciesRepo {
    policies: Policy[] = [
        {
            id: 1,
            name: 'Policy 1',
            description: 'Description for Policy 1'
        },
        {
            id: 2,
            name: 'Policy 2',
            description: 'Description for Policy 2'
        },
        {
            id: 3,
            name: 'Policy 3',
            description: 'Description for Policy 3'
        },
        {
            id: 4,
            name: 'Policy 4',
            description: 'Description for Policy 4'
        },
        {
            id: 5,
            name: 'Policy 5',
            description: 'Description for Policy 5'
        }
    ];

    getPolicies(): Policy[] {
        return this.policies;
    }

    getPolicyById(id: number): Policy | undefined {
        return this.policies.find(policy => policy.id === id);
    }
}

import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Course {
  id: number;
  name: string;
  category: string;
  duration: number;
  fee: number;
}

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  route = inject(ActivatedRoute);

  allCourses: Course[] = [
    {
      id: 101,
      name: 'Angular Fundamentals',
      category: 'Development',
      duration: 40,
      fee: 5000
    },
    {
      id: 102,
      name: 'Azure Fundamentals',
      category: 'Cloud',
      duration: 24,
      fee: 4000
    },
    {
      id: 103,
      name: 'Python Programming',
      category: 'Development',
      duration: 30,
      fee: 3500
    },
    {
      id: 104,
      name: 'AWS Fundamentals',
      category: 'Cloud',
      duration: 25,
      fee: 4500
    },
    {
      id: 105,
      name: 'SQL Fundamentals',
      category: 'Database',
      duration: 20,
      fee: 3000
    },
    {
      id: 106,
      name: 'MongoDB',
      category: 'Database',
      duration: 15,
      fee: 2500
    }
  ];

  category = signal<string>('');
  
  courses = computed(() => {
    if(this.category() === 'All') {
      return this.allCourses;
    } else {
      return this.allCourses.filter(course => course.category === this.category());
    }
  });

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      this.category.set(params.get('category') || 'All');
    });
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, TimelineModule, CardModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  events = [
    { 
      status: 'Senior Software Engineer (Full-Stack)', 
      date: 'February 2026 - Present', 
      company: '9ine',
      icon: 'fa-solid fa-star', 
      color: '#0ea5e9',
      description: 'Leading the architecture and development of scalable enterprise applications. Bridging the gap between high-performance Angular 17+ frontends and robust .NET Core RESTful APIs, with a strong focus on clean architecture and cloud-native integration.'
    },
    { 
      status: 'Frontend Developer', 
      date: 'October 2022 - January 2026', 
      company: '9ine',
      icon: 'fa-solid fa-code', 
      color: '#4ade80',
      description: 'Developed and maintained highly responsive Single Page Applications using Angular. Integrated complex state management via RxJS, implemented pixel-perfect UI/UX designs, and optimized application performance for critical workflows.'
    },
    { 
      status: 'Junior Frontend Developer', 
      date: 'March 2022 - September 2022', 
      company: '9ine',
      icon: 'fa-solid fa-desktop', 
      color: '#a855f7',
      description: 'Collaborated with cross-functional teams to build interactive UI components. Gained deep expertise in CSS Flexbox/Grid, TypeScript, and modern component-driven architectures while migrating legacy codebases.'
    },
    { 
      status: 'Trainee Frontend Developer', 
      date: 'August 2021 - February 2022', 
      company: '9ine',
      icon: 'fa-solid fa-book-open', 
      color: '#f59e0b',
      description: 'Initiated career journey by rapidly mastering modern web development fundamentals. Assisted senior developers in bug fixing, writing unit tests, and delivering minor feature enhancements under Agile methodologies.'
    }
  ];
}

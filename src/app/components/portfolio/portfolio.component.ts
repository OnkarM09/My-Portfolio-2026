import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {
  projects = [
    {
      title: 'Surrey Express Cars',
      description: 'A complete, real-world booking platform developed for a UK-based executive car service. Built with Angular and PrimeNG, it features a sleek, dark-themed UI and streamlined reservation flows.',
      tags: ['Angular', 'TypeScript', 'PrimeNG', 'Client Project'],
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80',
      link: 'https://surreyexpresscar.co.uk/',
      github: 'https://github.com/OnkarM09/project-surrey-executive-cars'
    },
    {
      title: 'SocialApp - Enterprise Social Network',
      description: 'A modular, enterprise-grade full-stack application using a Clean Architecture backend and feature-first Angular frontend. Implements real-time live chat via SignalR.',
      tags: ['.NET 9', 'Angular 17', 'SignalR', 'Docker', 'EF Core'],
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
      link: 'https://thenewsocialapp.azurewebsites.net/',
      github: 'https://github.com/OnkarM09/SocialApp-net9'
    },
    {
      title: 'Data Structures & Algorithms (JavaScript)',
      description: 'A comprehensive collection of optimized data structures and algorithmic implementations in JavaScript, demonstrating foundational computer science principles and problem-solving skills.',
      tags: ['JavaScript', 'Node.js', 'Algorithms', 'Data Structures'],
      image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80',
      link: 'https://github.com/OnkarM09',
      github: 'https://github.com/OnkarM09'
    },
    {
      title: 'Webstore Angular Platform',
      description: 'A modern, responsive e-commerce storefront built with Angular and Angular Material. Features complex state management, dynamic routing, a seamless checkout flow, and live Stripe payment integration.',
      tags: ['Angular', 'TypeScript', 'Stripe API', 'Angular Material'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
      link: 'https://websotore-by-om.netlify.app/',
      github: 'https://github.com/OnkarM09/webstore-angular-project'
    },
    {
      title: 'Omnifood UI/UX Platform',
      description: 'A visually stunning, AI-powered food subscription landing page. Built as a Progressive Web App (PWA) with a strong focus on modern UI/UX principles, CSS Grid/Flexbox architecture, and fluid responsiveness.',
      tags: ['HTML5', 'CSS3', 'UI/UX Design', 'PWA'],
      image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=600&q=80',
      link: 'https://omnifood-by-om.netlify.app/',
      github: '#'
    },
    {
      title: 'My Contacts PWA',
      description: 'A lightweight, installable Progressive Web App (PWA) for managing contacts. Designed to work flawlessly across iOS and Android devices directly from the browser.',
      tags: ['React', 'JavaScript', 'HTML/CSS', 'PWA'],
      image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&q=80',
      link: 'https://onkarm09.github.io/',
      github: 'https://github.com/OnkarM09/OnkarM09.github.io'
    }
  ];
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  skills = [
    { name: 'Angular (14+)', icon: 'fa-brands fa-angular', description: 'Expertise in building scalable SPAs with RxJS, standalone components, and modern state management.' },
    { name: '.NET 9 & Web API', icon: 'fa-brands fa-microsoft', description: 'Strong backend foundation architecting secure RESTful services and Clean Architecture patterns.' },
    { name: 'SQL Server & EF Core', icon: 'fa-solid fa-database', description: 'Proficient in relational database design, query optimization, and Object-Relational Mapping.' },
    { name: 'Data Structures & Algorithms', icon: 'fa-solid fa-diagram-project', description: 'Deep understanding of algorithmic complexity, graph theory, and advanced data structures.' }
  ];

  certifications = [
    {
      title: 'Asp.Net Core 10 (.NET 10) | True Ultimate Guide',
      issuer: 'Udemy',
      icon: 'fa-brands fa-microsoft',
      description: 'Comprehensive mastery of .NET 10, including RESTful APIs, Clean Architecture, and advanced backend development.'
    },
    {
      title: 'Angular - The Complete Guide',
      issuer: 'Udemy',
      icon: 'fa-brands fa-angular',
      description: 'Deep dive into modern Angular architecture, state management, routing, and reactive programming.'
    },
    {
      title: 'AI Coder: Complete Claude Code & Coding Agents Course',
      issuer: 'Udemy',
      icon: 'fa-solid fa-robot',
      description: 'Advanced course on integrating and building with AI coding agents and autonomous workflows.'
    },
    {
      title: 'C# 13 - Ultimate Guide - Beginner to Advanced',
      issuer: 'Udemy',
      icon: 'fa-solid fa-code',
      description: 'In-depth exploration of C# 13 features, object-oriented programming, and advanced language mechanics.'
    },
    {
      title: 'Legacy JavaScript Algorithms and Data Structures',
      issuer: 'freeCodeCamp',
      icon: 'fa-brands fa-js',
      description: 'Rigorous curriculum covering core programming concepts, algorithms, and data structure implementations in JavaScript.'
    },
    {
      title: 'JavaScript Data Structure and Algorithms',
      issuer: 'Udemy',
      icon: 'fa-solid fa-diagram-project',
      description: 'Practical implementations of complex algorithms, Big O notation, and optimized data structures.'
    },
    {
      title: 'CS50: Introduction to Databases with SQL',
      issuer: 'Harvard University',
      icon: 'fa-solid fa-database',
      description: 'Rigorous foundation in database design, normalization, querying, and relational algebra.'
    }
  ];
}

import { Injectable } from '@angular/core';

export interface Project {
  name: string;
  description:string[];
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private projects: Project[] = [
    { name: 'Diet Planner', description: [
      'Developed a comprehensive diet planner application using Angular, Spring Boot, and MySQL.',
      'Designed and implemented admin functionality for nutritionists to create, manage, and update diet plans, reducing manual workload by 50%',
      'Enabled user engagement through subscription, feedback, and detailed plan viewing features, enhancing user interaction and satisfaction'
    ] },
    { name: 'Employee Management System', description: ['A Java-based system for performing CRUD operations on employee data.',
      'Implemented features for adding, updating, deleting, and viewing employee records using Java Swing for the UI and JDBC for database connectivity.', 
      'Ensured data integrity and efficient database operations with MySQL.'
     ]},
     { name: 'B2B Cloud Application', description: ['Designed a full-stack web-based application for B2B clients to manage products and services.',
      'Implemented CRUD operations for product management and created an interactive dashboard.', 
      'Technologies used include Angular for the frontend, Spring Boot for the backend, and MySQL for the database.'
     ]},
      { name: 'My Fitness Application', description: ['Developed a clean fitness application that allows users to track workouts and monitor progress.',
      'Designed an intuitive dashboard for users to view and manage their fitness plans.',
      'Implemented user authentication and data storage using Firebase, ensuring secure access and data management.'
     ]},
     { name: 'Portfolio Website', description: ['Developed a personal portfolio website to showcase projects and skills using Angular and CSS.'] },
  ];

  getProjects() { return this.projects; }
}

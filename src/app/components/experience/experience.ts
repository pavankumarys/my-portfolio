import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {
experiences = [
  { 
    role: 'Software Engineer', 
    company: 'LTIMindtree', 
    duration: 'June 2024 - Present', 
    description: 'Contributing to enterprise-level web applications and backend services.', 
    details: ['Developed and maintained components for the Digital Credit Memo Project in the Global Lending System (GLS), leveraging Java, Spring Boot, and Angular', 
      'Designed and optimized REST APIs for efficient credit memo processing, ensuring high performance and scalability',
      'Collaborated with cross-functional teams to gather requirements, implement features, and resolve issues, enhancing overall project delivery',
      'Participated in code reviews and implemented best practices to improve code quality and maintainability'] 
  },
  { 
    role: 'Intern', 
    company: 'HighRadius', 
    duration: 'June 2022 - May 2023', 
    description: 'Gained exposure to production-level code and real-world project environments.', 
    details: ['Automated data retrieval from carrier websites using Java and Selenium, improving accuracy and streamlining data storage for critical information such as claims and Proof of Delivery (POD)',
       'Enhanced productivity by optimizing data organization and retrieval processes, reducing errors and improving overall efficiency',
       'Collaborated with senior developers to understand project requirements and implement effective solutions, gaining valuable insights into industry practices'] 
  },
  { 
    role: 'Intern', 
    company: 'LTIMindtree', 
    duration: 'Sept 2023 - Dec 2023', 
    description: 'Gained practical knowledge and expanded skills in software development during the internship.', 
    details: [' Developed a comprehensive web application using Angular for the frontend and Spring Boot for the backend, implementing features such as user authentication, data visualization, and responsive design'] 
  }
];


}

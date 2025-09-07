import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
 name = 'Pavan';
  profession = 'Java Full Stack Developer';
  summary = `I am a dedicated technology professional with a Bachelor of Technology in Computer Science Engineering (CSE) from Lovely Professional University. Currently, I work at LTIMindtree in the Global Lending System (GLS) under the Wealth domain. With a strong foundation in computer science and a passion for technology, I have honed my skills in programming, system architecture, and problem-solving.

In my role at LTIMindtree, I am responsible for designing and implementing scalable solutions, collaborating with cross-functional teams, and ensuring the seamless integration of systems to improve overall performance. I am continuously learning and adopting new technologies to stay at the forefront of the industry.

Before my current role, I gained hands-on experience during my internship at HighRadius and LTI Mindtree, where I contributed to real-time projects, enhancing my technical skills and understanding of production environments. These experiences have strengthened my problem-solving abilities and taught me how to work efficiently under pressure.

I am always open to learning and applying new skills, whether it’s through hands-on projects or by exploring the latest industry trends. My goal is to grow as a software engineer, contributing to innovative projects and continuously improving my expertise.`;

    education = [
    { degree: 'B.Tech', institution: 'Lovely Professional University', year: '2019-2023', details: 'CGPA:8.25' },
    { degree: '12th', institution: 'Narayana Junior College', year: '2017-2019', details: 'CGPA:9.79' },
    { degree: '10th', institution: 'D.V.D.B.S Chinmaya vidyalaya', year: '2015-2016', details: 'CGPA:9.8' }
  ];

  achievements = [
    'Oracle Certified Java Programmer (OCJP)',
    'Highway to HighRadius Internship'  ];

  experience = [
    { role: 'Junior Software Developer', company: 'Amiti Software', period: 'July 2023 - Present', description: 'Working on end-to-end vehicle remarketing solutions.', technologies: ['ASP DOTNET Core', 'Spring Boot', 'React'] },
    { role: 'Advanced RPA Intern', company: 'Highradius', period: 'June 2022 - May 2023', description: 'Built automation for order-to-cash cycle.', technologies: ['Java', 'SQL', 'Hibernate'] }
  ];
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
skills: string[] = [ 'Java', 'Spring Boot', 'SQL','RESTful APIs','Hibernate/JPA','Angular','Git','Maven','Jira','Junit' ,'TypeScript', 'HTML/CSS'];

}

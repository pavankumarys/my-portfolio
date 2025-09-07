import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  name = 'Pavan';
  profession = 'Software Developer';
  experience = 2; // years
}

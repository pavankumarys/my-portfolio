import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  imports: [FormsModule,CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class Contact {
onSubmit(event: Event) {
    event.preventDefault(); 
    alert('Message sent successfully!');
  }

}

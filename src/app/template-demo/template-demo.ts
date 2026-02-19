import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // <-- Use CommonModule instead of NgIf

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule, CommonModule], // <-- CommonModule provides *ngIf and *ngFor
  templateUrl: './template-demo.html',
  styleUrls: ['./template-demo.css'], // fixed typo
})
export class TemplateDemo {
  title = 'Template Driven Demo';

  // Existing fields
  username = '';
  email = '';
  password = '';
  role = '';
  gender = '';
  status = '';
  comments = '';

  // New fields
  phone = '';
  address = '';
  department = '';

  submitted = false;

  onSubmit() {
    this.submitted = true;
    console.log({
      username: this.username,
      email: this.email,
      password: this.password,
      role: this.role,
      gender: this.gender,
      status: this.status,
      comments: this.comments,
      phone: this.phone,
      address: this.address,
      department: this.department
    });
  }
}

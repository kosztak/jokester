import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent {
  isRegisterMode = false;
  username = '';
  password = '';
  confirmPassword = '';

  constructor(private authService: AuthService) {}

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;
  }

  onSubmit() {
    if (this.isRegisterMode) {
      if (this.password !== this.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      this.authService.register(this.username, this.password).subscribe({
        next: () => alert('Registration successful! You can now log in.'),
        error: (err) => {
          alert('Registration failed: ' + err.error);
        },
      });
    } else {
      this.authService.login(this.username, this.password).subscribe({
        next: () => alert('Login successful!'),
        error: (err) => {
          alert('Login failed: ' + err.error);
        },
      });
    }
  }
}

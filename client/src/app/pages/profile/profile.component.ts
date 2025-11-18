import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { User } from '../../core/models/user';
import { Joke } from '../../core/models/joke';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  jokes: Joke[] = [];
  newJokeSetup: string = '';
  newJokePunchline: string = '';

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe((user) => {
      this.user = user;
    });

    if (this.user) {
      this.apiService.getJokesByUser().subscribe((jokes) => {
        this.jokes = jokes;
      });
    }
  }

  onSubmit() {
    if (!this.newJokeSetup || !this.newJokePunchline) {
      alert('Please fill in both setup and punchline.');
      return;
    }

    this.apiService
      .create({ setup: this.newJokeSetup, punchline: this.newJokePunchline })
      .subscribe({
        next: (joke) => {
          this.jokes.push(joke);
          this.newJokeSetup = '';
          this.newJokePunchline = '';
          alert('Joke created successfully!');
        },
        error: (err) => {
          alert('Failed to create joke: ' + err.error);
        },
      });
  }
}

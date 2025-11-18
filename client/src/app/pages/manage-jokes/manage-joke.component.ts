import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Joke } from '../../core/models/joke';
import { ApiService } from '../../core/services/api.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-manage-jokes',
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-joke.component.html',
  styleUrl: './manage-joke.component.scss',
})
export class ManageJokeComponent {
  private joke: Joke | null = null;
  private route = inject(ActivatedRoute);
  editingJoke = { setup: '', punchline: '' };

  constructor(private apiService: ApiService) {
    this.route.params.subscribe((params) => {
      const jokeId = params['id'];
      if (jokeId) {
        this.apiService.getById(jokeId).subscribe((joke) => {
          this.joke = joke;
          this.editingJoke = { setup: joke.setup, punchline: joke.punchline };
        });
      }
    });
  }

  onSubmit() {
    if (this.joke) {
      this.apiService.update(this.joke.id, this.editingJoke).subscribe((response) => {
        console.log('Joke updated:', response);
      });
    }
  }

  onReset() {
    if (this.joke) {
      this.editingJoke = { setup: this.joke.setup, punchline: this.joke.punchline };
    }
  }

  onDelete() {
    if (this.joke) {
      this.apiService.delete(this.joke.id).subscribe(() => {
        console.log('Joke deleted');
      });
    }
  }
}

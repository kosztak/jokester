import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Joke } from '../../core/models/joke';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  jokes: Joke[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.getAll().subscribe((data) => {
      this.jokes = data;
    });
  }
}

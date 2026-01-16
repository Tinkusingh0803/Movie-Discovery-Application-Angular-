import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieStore } from '../../services/movies/movie.store';

@Component({
  standalone: true,
  selector: 'app-favorites',
  imports: [CommonModule],
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.css'],
})
export class Favorites implements OnInit {

  constructor(
    public store: MovieStore,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.store.loadFavorites();
  }

  remove(imdbID: string): void {
    this.store.removeFromFavorites(imdbID);
  }

  goToDetails(id: string): void {
    this.router.navigate(['/movie', id]);
  }
}

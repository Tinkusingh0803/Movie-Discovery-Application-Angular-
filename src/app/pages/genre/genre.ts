import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieStore } from '../../services/movies/movie.store';

@Component({
  standalone: true,
  selector: 'app-genre',
  imports: [CommonModule],
  templateUrl: './genre.html',
  styleUrls: ['./genre.css']
})
export class Genre implements OnInit {

  genreName!: string;
  page = 1;

  constructor(
    private route: ActivatedRoute,
    public store: MovieStore, private router: Router,
  ) { }

  ngOnInit(): void {
    this.genreName = this.route.snapshot.paramMap.get('genreName')!;
    this.loadMovies();
  }

  loadMovies(): void {
    this.store.loadGenreMovies(this.genreName, this.page);
  }

  loadMore(): void {
    this.page++;
    this.loadMovies();
  }
  goToDetails(imdbID: string): void {
    this.router.navigate(['/movie', imdbID]);
  }
}

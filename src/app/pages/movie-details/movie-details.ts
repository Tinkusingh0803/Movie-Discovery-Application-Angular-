import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieApiService } from '../../services/movies/movie-api.service';
import { CommonModule } from '@angular/common';
import { map, Observable } from 'rxjs';
import { RuntimePipe } from '../../pipes/runtime-pipe';

@Component({
  standalone: true,
  selector: 'app-movie-details',
  imports: [CommonModule, RuntimePipe],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails implements OnInit {
  movie: any = null;
  watchlist: string[] = [];
  loading = true;

  movie$!: Observable<any>;
  constructor(
    private movieApi: MovieApiService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.loading = false;

    // Load watchlist
    const stored = localStorage.getItem('watchlist');
    this.watchlist = stored ? JSON.parse(stored) : [];

    this.movie$ = this.movieApi.getMovieById(id).pipe(
      map((res: any) => {
        this.loading = true;
        return res?.Response === 'True' ? res : null;
      })
    );
  }

  isInWatchlist(imdbID: string): boolean {
    return this.watchlist.includes(imdbID);
  }

  toggleWatchlist(movie: any) {
    const index = this.watchlist.indexOf(movie.imdbID);
    if (index > -1) {
      this.watchlist.splice(index, 1);
    } else {
      this.watchlist.push(movie.imdbID);
    }

    localStorage.setItem('watchlist', JSON.stringify(this.watchlist));
  }
}

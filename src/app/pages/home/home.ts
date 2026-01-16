import { ChangeDetectorRef, Component } from '@angular/core';
import { MovieApiService } from '../../services/movies/movie-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LazyImg } from '../../directives/lazy-img';
import { MovieStore } from '../../services/movies/movie.store';
import { HttpService } from '../../services/movies/centralized-http.service';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, FormsModule, LazyImg],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  searchText = '';
  categories = [
    { label: 'Home', query: 'home' },
    { label: 'Action', query: 'action' },
    { label: 'Drama', query: 'drama' },
    { label: 'Comedy', query: 'comedy' },
    { label: 'Thriller', query: 'thriller' },
    // { label: 'My Favourites', query: 'favourites' }

  ];
  headerPages = [
    { label: 'My Favourites', query: 'favourites' },
    { label: 'Genre', query: 'genre' }


  ];

  constructor(
    public store: MovieStore,
    private router: Router, public httpService: HttpService
  ) { }

  get loading() {
    return this.httpService.loading(); // bind spinner to centralized loading
  }

  ngOnInit(): void {
    // this.store.loadCategory('home', 'Home');
    this.store.loadAllCategories(this.categories);
  }

  onCategorySelect(category: any): void {
    if (category.query == 'favourites') {
      this.router.navigate(['/favorites']);
    } else {
      this.router.navigate(['/genre', category.query]);

    }
  }

  onSearch(): void {
    this.router.navigate(['/search']);

    // if (!this.store.searchText().trim()) {
    //   this.store.loadCategory('home', 'Home');
    //   return;
    // }
    // this.store.searchMovies(this.store.searchText());
  }

  goToDetails(imdbID: string): void {
    this.router.navigate(['/movie', imdbID]);
  }
  // goToGenre(category: any) {
  //   this.router.navigate(['/genre', category.query]);
  // }
}

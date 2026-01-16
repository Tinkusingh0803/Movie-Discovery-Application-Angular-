import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { SearchStore } from '../../services/movies/search.store';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-search',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search implements OnInit, OnDestroy {
  searchControl = new FormControl('');
  sub!: Subscription;

  constructor(public store: SearchStore, private router: Router,) { }

  ngOnInit() {
    this.sub = this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this.store.searchText.set(value || '');
        this.store.search(true);
      });
  }
  clearSearch(): void {
    this.searchControl.setValue('', { emitEvent: false });
    this.store.clearSearch();
  }
  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  selectRecent(text: string) {
    this.searchControl.setValue(text);
  }
  goToDetails(imdbID: string): void {
    this.router.navigate(['/movie', imdbID]);
    console.log('sdfsd', imdbID);

  }
}

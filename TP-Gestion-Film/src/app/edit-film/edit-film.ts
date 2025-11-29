import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Film } from '../models/film';
import { Filmservice } from '../services/filmservice';

@Component({
  selector: 'app-edit-film',
  imports: [FormsModule],
  templateUrl: './edit-film.html',
})
export class EditFilm implements OnInit {
  filmmodifie = new Film();
  filmId!: number;
  
  constructor(
    private fs: Filmservice,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  
  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.filmId = Number(idParam);
      this.getFilmById();
    } else {
      console.error('Film ID not found in route');
      this.router.navigate(['/lfilms']);
    }
  }
  
  getFilmById() {
    if (!this.filmId) {
      console.error('Film ID is not set');
      return;
    }
    this.fs.getFilmById(this.filmId).subscribe({
      next: (data) => {
        this.filmmodifie = { ...data };
        this.filmmodifie.id = this.filmId; // Ensure ID is set from route param
        console.log('Film loaded:', this.filmmodifie);
      },
      error: (err) => {
        console.error('Error loading film:', err);
        alert('Error loading film. Please try again.');
      }
    });
  }
  
  modifierFilm() {
    // Always ensure ID is set from the route parameter
    if (!this.filmId) {
      console.error('Cannot update film: filmId is not set');
      alert('Error: Film ID is missing. Cannot update.');
      return;
    }
    
    // Ensure the film object has all required fields with the correct ID
    const filmToUpdate: Film = {
      id: this.filmId,
      title: this.filmmodifie.title,
      anne: this.filmmodifie.anne
    };
    
    console.log('Updating film with ID:', this.filmId);
    console.log('Film data to update:', filmToUpdate);
    
    this.fs.updateFilm(filmToUpdate).subscribe({
      next: (response) => {
        console.log('Film updated successfully:', response);
        this.router.navigate(['/lfilms']); // Redirect to list after updating
      },
      error: (err) => {
        console.error('Error updating film:', err);
        console.error('Error status:', err.status);
        console.error('Error URL:', err.url);
        console.error('Film ID:', this.filmId);
        console.error('Film data:', filmToUpdate);
        alert(`Error updating film (${err.status}). Please check the console and ensure json-server is running.`);
      }
    });
  }
  
  annuler() {
    this.router.navigate(['/lfilms']); // Redirect to list
  }
}


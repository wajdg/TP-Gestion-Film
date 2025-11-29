import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Film } from '../models/film';
import { Filmservice } from '../services/filmservice';

@Component({
  selector: 'app-ajout-film',
  imports: [FormsModule],
  templateUrl: './ajout-film.html',
})
export class AjoutFilm {
  nouveaufilm = new Film();
  
  constructor(private fs: Filmservice, private router: Router) {}
  
  ajouterFilm() {
    this.fs.addFilm(this.nouveaufilm).subscribe(() => {
      this.router.navigate(['/lfilms']); // Redirect to list after adding
    });
  }
  
  annuler() {
    this.router.navigate(['/lfilms']); 
  }
}


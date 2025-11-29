import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Film } from '../models/film';

@Injectable({
  providedIn: 'root',
})
export class Filmservice {
  constructor( private http: HttpClient ) {}
  api = 'http://localhost:3000/films';
  getFilms(): Observable<Film[]> { return this.http.get<Film[]>(this.api); }
  getFilmById(id: number): Observable<Film> { return this.http.get<Film>(`${this.api}/${id}`); }
  deleteFilm(id: number) { return this.http.delete<Film>(`${this.api}/${id}`); }
  addFilm(film: Film) { return this.http.post<Film>(this.api, film); }
  updateFilm(film: Film) { 
    const filmId = film.id;
    const updateUrl = `${this.api}/${filmId}`;
    const filmToUpdate = { ...film, id: filmId };
    return this.http.put<Film>(updateUrl, filmToUpdate); 
  }
}

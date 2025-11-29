import { Routes } from '@angular/router';
import { Listfilm } from './listfilm/listfilm';
import { AjoutFilm } from './ajout-film/ajout-film';
import { EditFilm } from './edit-film/edit-film';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { filmGuard } from './film-guard';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'forbidden', component: Forbidden },
    { path: '', redirectTo: 'lfilms', pathMatch: 'full' },
    { path: 'lfilms', component: Listfilm },
    { path: 'add-Films', component: AjoutFilm, canActivate: [filmGuard] },
    { path: 'edit-film/:id', component: EditFilm },
];

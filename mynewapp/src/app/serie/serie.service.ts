import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Serie } from './serie.model';
import { series } from './data';

@Injectable({
  providedIn: 'root'
})
export class SerieService {

  constructor() {}

  getSeries(): Observable<Serie[]> {
    return of(series);
  }
}
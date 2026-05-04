import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie.model';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css'
})
export class SerieList implements OnInit {

  series: Serie[] = [];
  selectedSerie!: Serie;
  averageSeasons: number = 0;

  constructor(private serieService: SerieService) {}

  getSeries(): void {
    this.serieService.getSeries().subscribe((series: Serie[]) => {
      this.series = series;
      this.selectedSerie = this.series[0];
      this.calculateAverage();
    });
  }

  calculateAverage(): void {
    const total = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    this.averageSeasons = total / this.series.length;
  }

  showDetail(serie: Serie): void {
    this.selectedSerie = serie;
  }

  ngOnInit(): void {
    this.getSeries();
  }
}
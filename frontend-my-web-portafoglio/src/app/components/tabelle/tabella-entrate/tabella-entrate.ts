import { Component, ElementRef, ViewChild } from '@angular/core';
import { EntrataDTO, EntrataService } from '../../../service/entrata-service/entrata';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Arrow } from '../../arrow/arrow';
import { Observable } from 'rxjs';
import { Page } from '../../../service/page-model/page';
import { Paginazione } from '../../paginazione/paginazione';
import { TabellaGenerica } from '../tabella-generica';
import { ColumnDefinition, Tabulator } from 'tabulator-tables';


@Component({
  selector: 'app-tabella-entrate',
  imports: [CurrencyPipe, DatePipe, Arrow, Paginazione],
  templateUrl: './tabella-entrate.html',
  styleUrl: './tabella-entrate.css',
})
export class TabellaEntrate extends TabellaGenerica<EntrataDTO> {
  override fetchDati(page: number, size: number, campo: string, ordine: 'asc' | 'desc'): Observable<Page<EntrataDTO>> {
    throw new Error('Method not implemented.');
  }

  @ViewChild('table') tableReff!: ElementRef;
  
  campo: 'dataEntrata' | 'importo' = 'dataEntrata';

  override table: Tabulator | null = null;

  colonne: ColumnDefinition[] = [
    { title: "Data", field: "dataEntrata" },
    { title: "Importo", field: "importo" },
    { title: "Descrizione", field: "descrizione" },
  ];  

  constructor(private entrataService: EntrataService) {
    super();
  }

  override ngAfterViewInit(): void {
    this.entrataService.getEntrate().subscribe({
      next: (dati) => this.creaTabulator(dati),
      error: (err) => console.error('Errore nel caricamento entrate', err),
    });
  }

  creaTabulator(dati: EntrataDTO[]): void {
    this.table = new Tabulator(this.tableReff.nativeElement, {
      data: dati,
      columns: this.colonne,
      pagination: true,
      paginationMode: 'local',
      paginationSize: 18,
      layout: 'fitColumns',
    });
  }
}

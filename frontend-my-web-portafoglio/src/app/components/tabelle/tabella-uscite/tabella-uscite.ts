import { Component, ElementRef, ViewChild } from '@angular/core';
import { UscitaDTO, UscitaService } from '../../../service/uscita-service/uscita';
import { Observable } from 'rxjs';
import { Page } from '../../../service/page-model/page';
import { TabellaGenerica } from '../tabella-generica';
import { ColumnDefinition, Tabulator } from 'tabulator-tables';

@Component({
  selector: 'app-tabella',
  imports: [],
  templateUrl: './tabella-uscite.html',
  styleUrl: './tabella-uscite.css',
})
export class Tabella extends TabellaGenerica<UscitaDTO> {

  @ViewChild('table') tableReff!: ElementRef;

  campo: 'dataSpesa' | 'importo' = 'dataSpesa';

  constructor(private uscitaService: UscitaService) {
    super();
  }

  override table: Tabulator | null = null;

  colonne: ColumnDefinition[] = [
      { title: "Data", field: "dataSpesa" },
      { title: "Importo", field: "importo" },
      { title: "Descrizione", field: "descrizione" },
    ];

  override ngAfterViewInit(): void {
    this.uscitaService.getUscite().subscribe({
      next: (dati) => this.creaTabulator(dati),
      error: (err) => console.error('Errore nel caricamento entrate', err),
    })    
  }

  creaTabulator(dati: UscitaDTO[]): void {
    this.table = new Tabulator(this.tableReff.nativeElement, {
      data: dati,
      columns: this.colonne,
      pagination: true,
      paginationMode: 'local',
      paginationSize: 18,
      layout: 'fitColumns',
    });
  }
  override fetchDati(
    page: number,
    size: number,
    campo: string,
    ordine: 'asc' | 'desc',
  ): Observable<Page<UscitaDTO>> {
    return this.uscitaService.getUscitePaginate(page, size, campo, ordine);
  }
}

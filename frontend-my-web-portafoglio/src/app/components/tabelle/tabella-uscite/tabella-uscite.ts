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

  campo: 'dataSpesa' | 'importo' = 'dataSpesa';

  constructor(private uscitaService: UscitaService) {
    super();
  }

  colonne: ColumnDefinition[] = [
      { title: "Data", field: "dataSpesa" },
      { title: "Importo", field: "importo" },
      { title: "Descrizione", field: "descrizione", headerSort: false },
      { title: "Categoria Spesa", field: "categoriaSpesa", headerSort: false }
    ];

  override fetchDati(
    page: number,
    size: number,
    campo: string,
    ordine: 'asc' | 'desc',
  ): Observable<Page<UscitaDTO>> {
    return this.uscitaService.getUscitePaginate(
      page,
      size,
      campo as 'dataSpesa' | 'importo',
      ordine
    );
  }
}

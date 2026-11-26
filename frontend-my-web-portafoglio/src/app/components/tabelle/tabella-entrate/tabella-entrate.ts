import { Component } from '@angular/core';
import { EntrataDTO, EntrataService } from '../../../service/entrata-service/entrata';
import { Observable } from 'rxjs';
import { Page } from '../../../service/page-model/page';
import { TabellaGenerica } from '../tabella-generica';
import { ColumnDefinition } from 'tabulator-tables';


@Component({
  selector: 'app-tabella-entrate',
  imports: [],
  templateUrl: './tabella-entrate.html',
  styleUrl: './tabella-entrate.css',
})
export class TabellaEntrate extends TabellaGenerica<EntrataDTO> {

  campo: 'dataEntrata' | 'importo' = 'dataEntrata';

  colonne: ColumnDefinition[] = [
    { title: "Data", field: "dataEntrata" },
    { title: "Importo", field: "importo" },
    { title: "Descrizione", field: "descrizione", headerSort: false },
  ];

  constructor(private entrataService: EntrataService) {
    super();
  }

  override fetchDati(
    page: number,
    size: number,
    campo: string,
    ordine: 'asc' | 'desc',
  ): Observable<Page<EntrataDTO>> {
    return this.entrataService.getPaginaEntrate(
      page,
      size,
      campo as 'dataEntrata' | 'importo',
      ordine
    );
  }
}

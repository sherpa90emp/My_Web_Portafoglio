import { Component } from '@angular/core';
import { AllTransactionDTO, AllTransactionService } from '../../../service/allTransaction-service/all-transaction-service';
import { Observable } from 'rxjs';
import { Page } from '../../../service/page-model/page';
import { TabellaGenerica } from '../tabella-generica';
import { ColumnDefinition } from 'tabulator-tables';

@Component({
  selector: 'app-tabella-all-transaction',
  imports: [],
  templateUrl: './tabella-all-transaction.html',
  styleUrl: './tabella-all-transaction.css',
})
export class TabellaAllTransaction extends TabellaGenerica<AllTransactionDTO> {

  campo: 'data' | 'importo' = 'data';

  colonne: ColumnDefinition[] = [
    { title: "Data", field: "data" },
    { title: "Importo", field: "importo" },
    { title: "Descrizione", field: "descrizione", headerSort: false },
    { title: "Categoria", field: "categoria", headerSort: false },
    { title: "Tipo", field: "tipo", headerSort: false },
  ];

  constructor(private allTransactionService: AllTransactionService) {
    super();
  }

  override fetchDati(
      page: number,
      size: number,
      campo: string,
      ordine: 'asc' | 'desc',
    ): Observable<Page<AllTransactionDTO>> {
      return this.allTransactionService.getPaginaAllTransaction(
        page,
        size,
        campo as 'data' | 'importo',
        ordine
      );
    }
}

import { AfterViewInit, Directive, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Page } from '../../service/page-model/page';
import { firstValueFrom, Observable } from 'rxjs';
import { ColumnDefinition, Tabulator } from 'tabulator-tables';

@Directive()
export abstract class TabellaGenerica<T> implements OnInit, AfterViewInit {
  paginaData: Page<T> | null = null;
  numeroPagina = 0;
  quantitaPagina = 18;
  ordine: 'asc' | 'desc' = 'desc';


  abstract campo: string;

  @ViewChild('table') tableRef!: ElementRef;

  protected table: Tabulator | null = null;
  abstract colonne: ColumnDefinition[];

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initTabulator();
  }

  abstract fetchDati(
    page: number,
    size: number,
    campo: string,
    ordine: 'asc' | 'desc',
  ): Observable<Page<T>>;

  caricaDati(): void {
    this.fetchDati(this.numeroPagina, this.quantitaPagina, this.campo, this.ordine).subscribe({
      next: (data) => (this.paginaData = data),
      error: (error) => console.error('Errore nel caricamento dei dati', error),
    });
  }

  ordina(campo: string, direzione: 'asc' | 'desc') {
    this.campo = campo;
    this.ordine = direzione;
    this.numeroPagina = 0;
    this.caricaDati();
  }

  initTabulator(): void {
    this.table = new Tabulator(this.tableRef.nativeElement, {
      ajaxRequestFunc: (_url, _config, _params) =>
        firstValueFrom(
          this.fetchDati(this.numeroPagina, this.quantitaPagina, this.campo, this.ordine)
        ),
      ajaxResponse: (_url, _params, response: Page<T>) => {
        this.paginaData = response;
        return response.content;
      },
      pagination: true,
      paginationMode: 'remote',
      sortMode: 'remote',
      columns: this.colonne,
    })
  }
}

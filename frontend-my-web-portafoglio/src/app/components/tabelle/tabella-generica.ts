import { AfterViewInit, Directive, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Page } from '../../service/page-model/page';
import { firstValueFrom, Observable } from 'rxjs';
import { ColumnDefinition, TabulatorFull as Tabulator } from 'tabulator-tables';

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
      ajaxURL: 'http://placeholder',
      pagination: true,
      paginationMode: 'remote',
      paginationSize: this.quantitaPagina,
      sortMode: 'remote',
      layout: 'fitColumns',
      columns: this.colonne,
      ajaxRequestFunc: (_url, _config, _params) => {
        this.numeroPagina = _params.page ? _params.page - 1 : 0;
        this.quantitaPagina = _params.size || this.quantitaPagina;

        if (_params.sort && _params.sort.length > 0) {
          this.campo = _params.sort[0].field;
          this.ordine = _params.sort[0].dir;
        }
        return firstValueFrom(
          this.fetchDati(this.numeroPagina, this.quantitaPagina, this.campo, this.ordine)
        )
      },
      ajaxResponse: (_url, _params, response: Page<T>) => {
        this.paginaData = response;
        return {
          last_page: response ? response.totalPages : 1,
          data: response ? response.content : []
        };
      }
    })
  }
}

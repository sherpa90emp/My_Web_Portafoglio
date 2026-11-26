import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Page } from '../page-model/page';

export interface AllTransactionDTO {
  id: number;
  importo: number;
  descrizione: string;
  data: string;
  categoria: string;
  tipo: string;
}
@Injectable({
  providedIn: 'root',
})
export class AllTransactionService {
  private apiUrl = `${environment.apiUrl}/api/movimento`;

  constructor(private http: HttpClient) {}

  getAllTransaction(): Observable<AllTransactionDTO[]> {
    return this.http.get<AllTransactionDTO[]>(this.apiUrl)
  }

  getPaginaAllTransaction(
    page: number,
    size: number,
    campo: string,
    ordine: 'asc' | 'desc'
  ): Observable<Page<AllTransactionDTO>> {
    const params = new HttpParams()
      .set('numeroPagina', page)
      .set('quantitaPagina', size)
      .set('campo', campo)
      .set('ordine', ordine);
    return this.http.get<Page<AllTransactionDTO>>(`${this.apiUrl}`, {params})
  }
}

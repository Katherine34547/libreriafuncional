import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Factura } from '../model/factura.model';
import { getCarToken } from '../core/cart-token';

@Injectable({
  providedIn: 'root'
})
export class GuestCheckoutService {
  private base = `${environment.baseUrl}/guest/checkout`;
  constructor(private http: HttpClient){}

  checkout(): Observable<Factura>{
    const params =  new HttpParams().set('token', getCarToken());
    return this.http.post<Factura>(this.base, { }, {params});
  }
  
  
}

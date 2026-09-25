import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../../../models/order';

interface CreateOrderDto {
  customerId: string;
  total: number;
}

@Injectable({ providedIn: 'root' })
export class OrdersDataService {
  constructor(private readonly http: HttpClient) {}

  list(): Observable<Order[]> {
    return this.http.get<Order[]>('/orders');
  }

  detail(id: string): Observable<Order> {
    return this.http.get<Order>(`/orders/${id}`);
  }

  create(body: CreateOrderDto): Observable<Order> {
    return this.http.post<Order>('/orders', body);
  }
}

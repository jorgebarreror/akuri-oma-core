import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({ selector: 'app-orders', standalone: true, template: '<h1>Orders</h1>' })
export class OrdersComponent {
  private readonly http = inject(HttpClient);

  list() {
    return this.http.get('/orders');
  }
}

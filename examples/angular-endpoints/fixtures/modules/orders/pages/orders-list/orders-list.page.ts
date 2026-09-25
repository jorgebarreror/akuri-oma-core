import { Component } from '@angular/core';
import { OrdersDataService } from './business/data/orders-data.service';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  template: '<h1>Orders</h1>',
})
export class OrdersListPage {
  constructor(private readonly data: OrdersDataService) {}
}

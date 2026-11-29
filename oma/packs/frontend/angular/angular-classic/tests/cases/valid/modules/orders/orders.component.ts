import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { OrdersService } from './orders.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<h1>Orders</h1>',
})
export class OrdersComponent {
  private readonly service = inject(OrdersService);
}

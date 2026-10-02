import { Injectable, inject } from '@angular/core';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class BreakpointObserverService {
  private readonly breakpointObserver = inject(BreakpointObserver);

  /** true when screen < 768px */
  public readonly isMobile$: Observable<boolean>;
  /** true when screen 768–991px */
  public readonly isTablet$: Observable<boolean>;
  /** true when screen ≥ 992px */
  public readonly isDesktop$: Observable<boolean>;

  constructor() {
    this.isMobile$ = this.breakpointObserver
      .observe(['(max-width: 767px)'])
      .pipe(map((s: BreakpointState) => s.matches), shareReplay(1));

    this.isTablet$ = this.breakpointObserver
      .observe(['(min-width: 768px) and (max-width: 991px)'])
      .pipe(map((s: BreakpointState) => s.matches), shareReplay(1));

    this.isDesktop$ = this.breakpointObserver
      .observe(['(min-width: 992px)'])
      .pipe(map((s: BreakpointState) => s.matches), shareReplay(1));
  }
}

import { Injectable } from '@angular/core';
import { DsTableColumn, DsTableRow } from '@shared/design/components';
import { UxKpiItem } from '@shared/ux';

/** Demo listing row shape. */
export interface ListingRow extends DsTableRow {
  folio: string;
  property: string;
  type: string;
  status: string;
  price: string;
}

/**
 * ListingDataService — OMA business/data. Provides the demo listing payloads.
 * Dumb data provider: no state, no logic beyond shaping demo payloads.
 */
@Injectable()
export class ListingDataService {
  readonly kpis: UxKpiItem[] = [
    { label: 'LISTING.KPI_TOTAL', value: 128, icon: 'package', tone: 'neutral', trend: '+12', trendUp: true },
    { label: 'LISTING.KPI_ACTIVE', value: 64, icon: 'check', tone: 'success', trend: 'Active', trendUp: true },
    { label: 'LISTING.KPI_PENDING', value: 23, icon: 'inbox', tone: 'warning', trend: 'Pending' },
    { label: 'LISTING.KPI_SOLD', value: 41, icon: 'banknote', tone: 'info', trend: 'Sold', trendUp: true },
  ];

  readonly columns: DsTableColumn[] = [
    { key: 'folio', label: 'LISTING.COL_FOLIO' },
    { key: 'property', label: 'LISTING.COL_PROPERTY' },
    { key: 'type', label: 'LISTING.COL_TYPE' },
    { key: 'status', label: 'LISTING.COL_STATUS' },
    { key: 'price', label: 'LISTING.COL_PRICE', format: (v) => `$${v}`, width: '10rem' },
  ];

  /** Raw (domain) value → i18n key, resolved by the state service on display. */
  readonly typeLabels: Record<string, string> = {
    'Single Family': 'LISTING.TYPE_SINGLE',
    Condo: 'LISTING.TYPE_CONDO',
    Duplex: 'LISTING.TYPE_DUPLEX',
    Townhouse: 'LISTING.TYPE_TOWNHOUSE',
  };

  readonly statusLabels: Record<string, string> = {
    Active: 'LISTING.STATUS_ACTIVE',
    Pending: 'LISTING.STATUS_PENDING',
    Sold: 'LISTING.STATUS_SOLD',
  };

  readonly rows: ListingRow[] = [
    { folio: 'LST-1001', property: '1234 Oak Ridge Dr', type: 'Single Family', status: 'Active', price: '425,000' },
    { folio: 'LST-1002', property: '567 Pine St', type: 'Condo', status: 'Pending', price: '289,500' },
    { folio: 'LST-1003', property: '901 Maple Ave', type: 'Duplex', status: 'Sold', price: '512,000' },
    { folio: 'LST-1004', property: '222 Birch Ln', type: 'Townhouse', status: 'Active', price: '348,000' },
    { folio: 'LST-1005', property: '77 Cedar Ct', type: 'Single Family', status: 'Active', price: '598,000' },
    { folio: 'LST-1006', property: '310 Elm St', type: 'Condo', status: 'Pending', price: '267,750' },
    { folio: 'LST-1007', property: '88 Willow Way', type: 'Duplex', status: 'Sold', price: '460,000' },
    { folio: 'LST-1008', property: '14 Ash Ave', type: 'Townhouse', status: 'Active', price: '389,500' },
    { folio: 'LST-1009', property: '420 Spruce Rd', type: 'Single Family', status: 'Pending', price: '540,000' },
    { folio: 'LST-1010', property: '95 Poplar Pl', type: 'Condo', status: 'Sold', price: '301,200' },
  ];
}
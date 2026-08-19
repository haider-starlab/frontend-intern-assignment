/**
 * Types the mock layer does not export.
 *
 * Everything else (Site, Zone, Controller, Alarm, SiteListRow, …) comes from
 * `@/mock` — it is the API contract and is not redeclared here.
 */

/** Shape returned by GET /api/summary. Drives the overview KPI tiles. */
export interface Summary {
  sitesTotal: number;
  sitesOnline: number;
  controllersOnline: number;
  controllersTotal: number;
  zonesIrrigating: number;
  zonesTotal: number;
  totalFlowGpm: number;
  openCriticalAlarms: number;
  openAlarmsTotal: number;
  waterUsedTodayGallons: number;
}

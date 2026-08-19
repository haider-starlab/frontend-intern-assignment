/**
 * Query key factory.
 *
 * Every key in the app is built here. That matters more than it looks: the
 * stream layer patches the cache directly with `setQueryData`, and it
 * can only find an entry if it can reproduce the exact key that created it.
 * Inline key arrays at call sites would make that impossible to guarantee.
 *
 * Keys are hierarchical, so a broad prefix invalidates everything beneath it —
 * `invalidateQueries({ queryKey: qk.site('site-1') })` covers that site's
 * zones, controllers and alarms in one call.
 */
export const qk = {
  summary: () => ['summary'] as const,

  alarms: (params: { limit?: number; acknowledged?: boolean } = {}) => ['alarms', params] as const,

  sites: () => ['sites'] as const,
  site: (siteId: string) => ['sites', siteId] as const,
  siteZones: (siteId: string) => ['sites', siteId, 'zones'] as const,
  siteControllers: (siteId: string) => ['sites', siteId, 'controllers'] as const,
  siteAlarms: (siteId: string) => ['sites', siteId, 'alarms'] as const,
} as const;

export type QueryKeys = typeof qk;

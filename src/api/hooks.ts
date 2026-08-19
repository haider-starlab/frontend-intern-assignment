import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import type { Alarm, Controller, Paginated, SiteListRow, Zone } from '@/mock';
import { apiGet } from './client';
import { qk } from './keys';
import type { Summary } from './types';

/**
 * Read hooks.
 *
 * The list endpoints return `Paginated<T>`, but every one of them returns the
 * whole collection in a single page. Unwrapping to a plain array here keeps the
 * pagination envelope out of components *and* makes the stream's cache patches
 * a one-line array map instead of a nested-object rewrite.
 */
const unwrap = <T>(page: Paginated<T>): T[] => page.data;

export function useSummary(): UseQueryResult<Summary, Error> {
  return useQuery({
    queryKey: qk.summary(),
    queryFn: ({ signal }) => apiGet<Summary>('/api/summary', signal),
  });
}

export function useSite(siteId: string | undefined): UseQueryResult<SiteListRow, Error> {
  return useQuery({
    queryKey: qk.site(siteId ?? ''),
    queryFn: ({ signal }) => apiGet<SiteListRow>(`/api/sites/${siteId}`, signal),
    enabled: Boolean(siteId),
  });
}

export function useSiteZones(siteId: string | undefined): UseQueryResult<Zone[], Error> {
  return useQuery({
    queryKey: qk.siteZones(siteId ?? ''),
    queryFn: ({ signal }) =>
      apiGet<Paginated<Zone>>(`/api/sites/${siteId}/zones`, signal).then(unwrap),
    enabled: Boolean(siteId),
  });
}

export function useSiteControllers(
  siteId: string | undefined,
): UseQueryResult<Controller[], Error> {
  return useQuery({
    queryKey: qk.siteControllers(siteId ?? ''),
    queryFn: ({ signal }) =>
      apiGet<Paginated<Controller>>(`/api/sites/${siteId}/controllers`, signal).then(unwrap),
    enabled: Boolean(siteId),
  });
}

export function useAlarms(
  params: { limit?: number; acknowledged?: boolean } = {},
): UseQueryResult<Alarm[], Error> {
  const search = new URLSearchParams();
  if (params.limit !== undefined) search.set('limit', String(params.limit));
  if (params.acknowledged !== undefined) search.set('acknowledged', String(params.acknowledged));
  const qs = search.toString();

  return useQuery({
    queryKey: qk.alarms(params),
    queryFn: ({ signal }) =>
      apiGet<Paginated<Alarm>>(`/api/alarms${qs ? `?${qs}` : ''}`, signal).then(unwrap),
  });
}

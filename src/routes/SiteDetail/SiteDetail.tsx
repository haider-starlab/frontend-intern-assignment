import { useParams } from 'react-router-dom';

/**
 * `/sites/:siteId` — Site Detail.
 *
 * The zones grid and the start/stop control surface land here in a later step.
 */
export function SiteDetail() {
  const { siteId } = useParams<{ siteId: string }>();

  return (
    <>
      <h1>Site {siteId}</h1>
    </>
  );
}

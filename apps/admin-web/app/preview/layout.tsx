import { serverCoreApi } from '@krinly/web-auth/server';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { isAdminPreviewEnabled } from '@/lib/preview/guard';

// Forces this subtree to render per-request. Without it, the build's static analysis short-
// circuits on the early notFound() (reached when the build runs without KRINLY_DEMO_MODE) before
// ever executing the dynamic-API call below, and bakes in a static 404.
export const dynamic = 'force-dynamic';

/**
 * Gate for every admin preview route: the development opt-in (see `lib/preview/guard.ts`) *and*
 * a real operator session — this stays inside the authenticated admin app and never substitutes
 * for operator authorization, even though every workspace it shows is fictional.
 */
export default async function AdminPreviewLayout({ children }: { children: ReactNode }) {
  if (!isAdminPreviewEnabled()) notFound();
  // The isolated sales-demo deployment has no core-api to ask; access is instead gated
  // server-side by middleware.ts before any route renders.
  if (process.env.KRINLY_DEMO_MODE === '1') return children;
  const api = await serverCoreApi();
  const { data, response } = await api.GET('/v1/operator/session');
  if (response.status === 403 || !data) notFound();
  return children;
}

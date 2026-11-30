// Excluded from middleware.ts's matcher: reachable without demo credentials and exposes no
// application data, so Railway's health check works the same in both deployments.
export function GET(): Response {
  return new Response('ok');
}

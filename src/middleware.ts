import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isProtected = createRouteMatcher([
  '/dashboard(.*)',
  '/api/protected(.*)',
  '/select-organization',
]);
const isOrgRequired = createRouteMatcher(['/dashboard(.*)']);
const isPublicWebhook = createRouteMatcher(['/api/webhooks(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicWebhook(req)) return NextResponse.next();

  if (isProtected(req)) {
    await auth.protect();
  }

  if (isOrgRequired(req)) {
    const { orgId, userId } = await auth();
    if (userId && !orgId) {
      return NextResponse.redirect(new URL('/select-organization', req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|map|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};

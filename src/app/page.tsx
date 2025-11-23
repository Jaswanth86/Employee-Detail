import { redirect } from 'next/navigation'

export default function Home() {
  // This page is routed to the main dashboard within the (app) group.
  // The redirect in the login page handles pointing to the initial page.
  // This file can be removed if a different root page is desired.
  redirect('/employees');
  return null;
}

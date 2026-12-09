import Link from 'next/link';
import { AuthProvider } from '@/components/AuthProvider';
import { StarredPlansProvider } from '@/components/StarredPlansProvider';
import UserMenu from '@/components/UserMenu';
import './globals.css';

export const metadata = {
  title: {
    default: 'PlatePlan',
    template: '%s | PlatePlan',
  },
  description: 'Plan your meals and track calories, protein, carbs and fat',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <StarredPlansProvider>
            <header className="header">
              <Link href="/" className="brand">
                PlatePlan
              </Link>
              <nav className="nav">
                <Link href="/plans">Meal plans</Link>
                <Link href="/plans/new">New plan</Link>
                <Link href="/starred">Starred</Link>
              </nav>
              <UserMenu />
            </header>
            <main className="main">{children}</main>
          </StarredPlansProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

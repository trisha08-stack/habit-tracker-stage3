import './globals.css';
import SWRegister from './sw-register';

export const metadata = {
  title: 'Habit Tracker',
  description: 'Track daily habits consistently',
  manifest: '/manifest.json',
  themeColor: '#22c55e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SWRegister />
        {children}
      </body>
    </html>
  );
}
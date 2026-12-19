import './globals.css';

export const metadata = {
  title: 'Subham & Pooja | A Wedding Celebration',
  description: 'A royal wedding invitation by The House of Tales.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

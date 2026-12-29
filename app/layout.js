import './globals.css';

export const metadata = { title: 'Chai Gap', description: 'One silly question a day. Guess who agrees with you.' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

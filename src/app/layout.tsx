import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: "Wolfee — Luxury E-Commerce",
  description: "AI-powered vertical luxury commerce by Lindani Nxumalo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

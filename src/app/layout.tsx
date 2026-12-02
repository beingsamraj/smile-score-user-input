import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { EmployeeSessionProvider } from '@/context/EmployeeSessionContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Smile Score - Employee Kiosk Portal',
  description:
    'Dual-biometric Face + Fingerprint check-in and Smile Score emotion kiosk',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#142D52]">
        <EmployeeSessionProvider>{children}</EmployeeSessionProvider>
      </body>
    </html>
  );
}

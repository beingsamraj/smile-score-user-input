import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { EmployeeSessionProvider } from '@/context/EmployeeSessionContext';
import { LanguageProvider } from '@/context/LanguageContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ஸ்மைல் ஸ்கோர் - பணியாளர் கியோஸ்க்',
  description:
    'Dual-biometric Face + Fingerprint check-in and Smile Score emotion kiosk',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ta" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#142D52]">
        <LanguageProvider>
          <EmployeeSessionProvider>{children}</EmployeeSessionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

import './globals.css';
import { Inter } from 'next/font/google';
import CartProviderWrapper from '@/components/CartProviderWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Greenfields Market',
  description: 'Next.js commerce starter with Firestore, EmailJS, and Cloudinary.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`site-body ${inter.className}`}>
        <CartProviderWrapper>{children}</CartProviderWrapper>
      </body>
    </html>
  );
}


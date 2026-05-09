import ThemeRegistry from '../theme/ThemeRegistry';
import AuthProvider from '../components/AuthProvider';
import Navbar from '../components/Navbar';
import ToastProvider from '../components/ToastProvider'; // <-- Import the new provider
import './globals.css';

export const metadata = {
  title: '2/M Ecosystem',
  description: 'Exclusive health, beauty, and wellness.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ThemeRegistry>
            <ToastProvider /> {/* <-- Use it here */}
            <Navbar />
            <main style={{ minHeight: '100vh', padding: '2rem 0' }}>
              {children}
            </main>
          </ThemeRegistry>
        </AuthProvider>
      </body>
    </html>
  );
}
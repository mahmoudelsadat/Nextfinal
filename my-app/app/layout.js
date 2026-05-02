import ThemeRegistry from '../theme/ThemeRegistry';
import AuthProvider from '../components/AuthProvider';
import Navbar from '../components/Navbar';

export const metadata = {
  title: '2M Premium Pharmacy',
  description: 'Exclusive health, beauty, and wellness.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ThemeRegistry>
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
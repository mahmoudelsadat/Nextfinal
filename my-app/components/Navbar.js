'use client';

import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Ecosystem', path: '/products' },
  ];

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography 
          variant="h4" 
          component={Link} 
          href="/" 
          sx={{ 
            textDecoration: 'none', 
            color: 'primary.main', 
            fontWeight: 900,
            letterSpacing: '2px'
          }}
        >
          2/M
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Button 
              key={link.name}
              color="inherit" 
              component={Link} 
              href={link.path}
              sx={{
                opacity: pathname === link.path ? 1 : 0.6,
                fontWeight: pathname === link.path ? 600 : 400,
                borderBottom: pathname === link.path ? '2px solid #00F0FF' : '2px solid transparent',
                borderRadius: 0,
                '&:hover': { opacity: 1, backgroundColor: 'transparent' }
              }}
            >
              {link.name}
            </Button>
          ))}
          
          {session && (
            <Button color="inherit" component={Link} href="/admin/products" sx={{ opacity: 0.6 }}>
              Admin
            </Button>
          )}

          {session ? (
             <Button variant="outlined" color="primary" onClick={() => signOut()} sx={{ ml: 2 }}>Logout</Button>
          ) : (
             <Button variant="contained" color="primary" component={Link} href="/login" sx={{ ml: 2 }}>Portal Access</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
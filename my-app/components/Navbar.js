'use client';

import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#060700', borderBottom: '1px solid #D4AF37' }} elevation={0}>
      <Toolbar>
        <Typography variant="h5" component={Link} href="/" sx={{ flexGrow: 1, textDecoration: 'none', color: '#D4AF37', fontWeight: 'bold' }}>
          2/M
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" component={Link} href="/">Home</Button>
          <Button color="inherit" component={Link} href="/about">About</Button>
          <Button color="inherit" component={Link} href="/products">Products</Button>
          <Button color="inherit" component={Link} href="/admin/products">Admin</Button>
          {session ? (
             <Button variant="outlined" color="primary" onClick={() => signOut()}>Logout</Button>
          ) : (
             <Button variant="contained" color="primary" component={Link} href="/login">Login</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
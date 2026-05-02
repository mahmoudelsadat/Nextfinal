'use client';

import { Container, Box, Typography, Button, Paper } from '@mui/material';
import { signIn } from 'next-auth/react';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function Login() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ p: 5, width: '100%', textAlign: 'center', border: '1px solid #D4AF37' }}>
          <Typography variant="h4" gutterBottom color="primary">
            Client Portal
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Sign in to access your exclusive 2/M account.
          </Typography>
          <Button
            variant="outlined"
            size="large"
            fullWidth
            startIcon={<GitHubIcon />}
            onClick={() => signIn('github', { callbackUrl: '/' })}
            sx={{ py: 1.5, borderColor: '#fff', color: '#fff', '&:hover': { borderColor: '#D4AF37', color: '#D4AF37' } }}
          >
            Continue with GitHub
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}
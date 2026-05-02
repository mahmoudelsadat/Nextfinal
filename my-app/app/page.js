
import { Container, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h1" gutterBottom sx={{ fontSize: { xs: '3rem', md: '5rem' } }}>
        2/M Premium
      </Typography>
      
     
      <Typography 
        variant="h5" 
        color="text.primary" 
        sx={{ mb: 6, fontWeight: 300 }}
      >
        Curated health and wellness. Experience the standard of luxury pharmacy care.
      </Typography>
      
      
      <Button 
        component={Link} 
        href="/products" 
        variant="contained" 
        size="large" 
        sx={{ px: 5, py: 1.5 }}
      >
        Explore Collection
      </Button>
    </Container>
  );
}
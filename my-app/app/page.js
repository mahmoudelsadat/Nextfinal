'use client';

import { Container, Typography } from '@mui/material';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 15 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <Typography variant="h1" gutterBottom sx={{ fontSize: { xs: '3rem', md: '5rem' }, color: '#fff' }}>
          2/M Ecosystem
        </Typography>
        
        <Typography 
          variant="h5" 
          sx={{ mb: 6, fontWeight: 300, color: 'text.secondary', maxWidth: '600px', mx: 'auto' }}
        >
          Curated health and wellness. Experience the standard of luxury, optimized for the future of your body.
        </Typography>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ display: 'inline-block' }}
        >
          <Link href="/products" style={{
            display: 'inline-block',
            padding: '16px 40px',
            background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.8) 0%, rgba(180, 174, 232, 0.8) 100%)',
            color: '#000',
            fontWeight: 600,
            borderRadius: '50px',
            textDecoration: 'none',
            boxShadow: '0 10px 25px -5px rgba(0, 240, 255, 0.3)'
          }}>
            Enter the Collection
          </Link>
        </motion.div>
      </motion.div>
    </Container>
  );
}
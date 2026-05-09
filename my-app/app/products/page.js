'use client';

import { useState, useEffect } from 'react';
import { Container, Box, Card, CardContent, Typography, Button, Skeleton } from '@mui/material';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        toast.error("Failed to load ecosystem data.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (name) => {
    toast.success(`${name} added to protocol.`);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 5, mb: 10 }}>
      <Typography variant="h2" gutterBottom align="center" sx={{ mb: 6 }}>
        The Ecosystem
      </Typography>
      
      <Box sx={{ 
        display: 'grid', 
        gap: 4, 
        gridTemplateColumns: { xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' } 
      }}>
        {loading ? (
           Array.from(new Array(8)).map((_, index) => (
             <Skeleton key={index} variant="rounded" height={400} sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 6 }} />
           ))
        ) : (
          products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <Box sx={{ position: 'relative', width: '100%', height: '220px', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    style={{ objectFit: 'contain', padding: '20px' }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                  <Typography variant="caption" sx={{ color: 'secondary.main', letterSpacing: '2px', mb: 1 }}>
                    {product.brand.toUpperCase()}
                  </Typography>
                  <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 600, mb: 2, lineHeight: 1.3 }}>
                    {product.name}
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ mt: 'auto', mb: 2 }}>
                    EGP {product.price}
                  </Typography>
                  <Button 
                    fullWidth 
                    variant="contained" 
                    onClick={() => handleAddToCart(product.name)}
                  >
                    Add to Protocol
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </Box>
    </Container>
  );
}
import { Container, Box, Card, CardMedia, CardContent, Typography, Button } from '@mui/material';

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <Container maxWidth="xl" sx={{ mt: 5, mb: 10 }}>
      <Typography variant="h2" gutterBottom align="center" sx={{ mb: 6 }}>
        The Collection
      </Typography>
      
      
      <Box sx={{ 
        display: 'grid', 
        gap: 3, 
        gridTemplateColumns: { 
          xs: 'repeat(1, 1fr)', 
          sm: 'repeat(2, 1fr)', 
          md: 'repeat(3, 1fr)', 
          lg: 'repeat(5, 1fr)' 
        } 
      }}>
        {products.map((product) => (
          <Card key={product.id} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardMedia
              component="img"
              height="220"
              image={product.image}
              alt={product.name}
              sx={{ objectFit: 'contain', p: 1 }} 
            />
            <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 2 }}>
              <Typography variant="caption" color="primary" display="block" gutterBottom>
                {product.brand.toUpperCase()}
              </Typography>
              
              <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 'bold', mb: 1, lineHeight: 1.2 }}>
                {product.name}
              </Typography>

              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ 
                  mb: 2,
                  display: '-webkit-box', 
                  WebkitLineClamp: 3, 
                  WebkitBoxOrient: 'vertical', 
                  overflow: 'hidden' 
                }}
              >
                {product.description}
              </Typography>
              
              <Typography variant="h6" color="primary" sx={{ mt: 'auto' }}>
                EGP {product.price}
              </Typography>
            </CardContent>
            <Button fullWidth variant="contained" sx={{ borderRadius: 0, py: 1.5 }}>
              Add to Cart
            </Button>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
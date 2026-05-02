import { Container, Typography, Box } from '@mui/material';

export default function About() {
  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Typography variant="h2" gutterBottom align="center">
        About Us
      </Typography>
      <Box sx={{ mt: 4, textAlign: 'justify', color: 'text.primary', lineHeight: 1.8 }}>
        <Typography paragraph>
          At 2M Premium Pharmacy, we redefine the healthcare experience by merging pharmaceutical expertise with an ultra-luxury lifestyle. 
        </Typography>
        <Typography paragraph>
          Our mission is to provide you with an exclusive selection of top-tier supplements, beauty regimens, and wellness protocols, carefully curated to support a holistic, healthy, and refined lifestyle. 
        </Typography>
      </Box>
    </Container>
  );
}
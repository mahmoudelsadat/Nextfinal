'use client';

import { Container, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <Container maxWidth="md" sx={{ mt: { xs: 8, md: 15 }, mb: 10, position: 'relative' }}>
      <Box 
        sx={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: -1,
          pointerEvents: 'none'
        }}
      />

      <motion.div variants={containerVariants} initial="hidden" animate="visible">
        
        <motion.div variants={itemVariants}>
          <Typography 
            variant="caption" 
            sx={{ 
              display: 'block', 
              textAlign: 'center', 
              color: 'primary.main', 
              letterSpacing: '4px', 
              textTransform: 'uppercase',
              mb: 2
            }}
          >
            System Overview
          </Typography>
          <Typography variant="h1" gutterBottom align="center" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, mb: 6 }}>
            Beyond Pharmacy.
          </Typography>
        </motion.div>

        <Box sx={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.02)', 
          backdropFilter: 'blur(16px)', 
          border: '1px solid rgba(255, 255, 255, 0.05)', 
          borderRadius: 6,
          p: { xs: 4, md: 6 },
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
        }}>
          <motion.div variants={itemVariants}>
            <Typography variant="h3" sx={{ mb: 3, fontSize: '1.5rem', color: 'secondary.main' }}>
              01. The Ecosystem
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '1.1rem', mb: 5 }}>
              2/M is not a traditional storefront; it is an enclosed, highly controlled ecosystem. We redefine the boundary between strict clinical precision and seamless digital fluidity. Every protocol, supplement, and wellness regimen is curated with an uncompromising standard of purity.
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography variant="h3" sx={{ mb: 3, fontSize: '1.5rem', color: 'secondary.main' }}>
              02. Biological Optimization
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '1.1rem', mb: 5 }}>
              We view the human body as the ultimate architecture. Our inventory operates as targeted upgrades—molecular tools designed to stabilize mood, accelerate recovery, and elevate baseline performance. No clutter. No noise. Just exact formulations.
            </Typography>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Typography variant="h3" sx={{ mb: 3, fontSize: '1.5rem', color: 'secondary.main' }}>
              03. Executive Exclusivity
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '1.1rem' }}>
              Your data and your protocols remain entirely within the 2/M mainframe. We operate independently of external social grids to guarantee absolute discretion. Welcome to the quiet luxury of absolute control.
            </Typography>
          </motion.div>
        </Box>

      </motion.div>
    </Container>
  );
}
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  Container, Typography, Button, Box, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  IconButton, CircularProgress
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import toast from 'react-hot-toast';

export default function ProductManager() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', brand: '', description: '', price: '', category: '', image: ''
  });

  const apiUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/products`;

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchProducts();
    }
  }, [status, router]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(apiUrl);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      toast.error('Failed to fetch inventory.');
    }
  };

  const handleOpen = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setFormData(product);
    } else {
      setEditingId(null);
      setFormData({ name: '', brand: '', description: '', price: '', category: '', image: '' });
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${apiUrl}/${editingId}` : apiUrl;

    try {
      await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      fetchProducts();
      handleClose();
      toast.success(editingId ? 'Product updated.' : 'Product added.');
    } catch (error) {
      toast.error('Failed to save product.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item from the ecosystem?')) return;
    try {
      await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
      fetchProducts(); 
      toast.success('Product removed.');
    } catch (error) {
      toast.error('Failed to delete product.');
    }
  };

  if (status === 'loading') {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress color="primary" /></Box>;
  }

  if (status === 'unauthenticated') return null;

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h3" color="primary">
          Core Command
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => handleOpen()}
          sx={{ py: 1.5, px: 3 }}
        >
          Add Item
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: 'text.secondary' }}>Name</TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>Brand</TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>Price (EGP)</TableCell>
              <TableCell align="right" sx={{ color: 'text.secondary' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell sx={{ color: 'text.primary' }}>{product.name}</TableCell>
                <TableCell sx={{ color: 'text.primary' }}>{product.brand}</TableCell>
                <TableCell sx={{ color: 'primary.main' }}>{product.price}</TableCell>
                <TableCell align="right">
                  <IconButton color="secondary" onClick={() => handleOpen(product)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(product.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="sm" 
        fullWidth 
        sx={{ 
          '& .MuiDialog-paper': { 
            backgroundColor: '#050914', 
            border: '1px solid #00F0FF',
            backgroundImage: 'none' // Removes default MUI elevation styling
          } 
        }}
      >
        <DialogTitle sx={{ color: 'primary.main' }}>
          {editingId ? 'Modify Parameters' : 'Initialize New Item'}
        </DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
            <TextField label="Product Name" name="name" value={formData.name} onChange={handleChange} fullWidth required />
            <TextField label="Brand" name="brand" value={formData.brand} onChange={handleChange} fullWidth required />
            <TextField label="Category" name="category" value={formData.category} onChange={handleChange} fullWidth required />
            <TextField label="Price (EGP)" name="price" value={formData.price} onChange={handleChange} fullWidth required />
            <TextField label="Description" name="description" value={formData.description} onChange={handleChange} fullWidth multiline rows={3} />
            <TextField label="Image URL" name="image" value={formData.image} onChange={handleChange} fullWidth placeholder="https://..." />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            {editingId ? 'Save Parameters' : 'Deploy Item'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
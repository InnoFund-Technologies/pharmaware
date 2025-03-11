import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { alpha } from '@mui/material';
import { productCategories } from '../data';

interface ProductGridProps {
   products: any[];
   addToCart: (product: any) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, addToCart }) => (
   <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
      {products.map((product) => (
         <Card
            key={product.id}
            sx={{
               width: 150,
               cursor: 'pointer',
               bgcolor: productCategories.find((c) => c.id === product.category)?.color || 'white',
               '&:hover': {
                  boxShadow: 3,
                  bgcolor: alpha(
                     productCategories.find((c) => c.id === product.category)?.color || 'white',
                     0.7
                  ),
               },
            }}
            onClick={() => addToCart(product)}
         >
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
               <Typography variant="body2" noWrap>
                  {product.name}
               </Typography>
               <Typography variant="body1" fontWeight="bold">
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}
               </Typography>
            </CardContent>
         </Card>
      ))}
   </Box>
);

export default ProductGrid;
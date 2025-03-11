import React from 'react';
import { Box, Chip } from '@mui/material';
import { alpha } from '@mui/material';
import { productCategories } from '../data';

interface CategoryFiltersProps {
   selectedCategory: number;
   setSelectedCategory: (category: number) => void;
}

const CategoryFilters: React.FC<CategoryFiltersProps> = ({ selectedCategory, setSelectedCategory }) => (
   <Box sx={{ display: 'flex', mb: 2, gap: 1, flexWrap: 'wrap' }}>
      <Chip
         label="All"
         onClick={() => setSelectedCategory(0)}
         color={selectedCategory === 0 ? 'primary' : 'default'}
         variant={selectedCategory === 0 ? 'filled' : 'outlined'}
      />
      {productCategories.map((category) => (
         <Chip
            key={category.id}
            label={category.name}
            onClick={() => setSelectedCategory(category.id)}
            color={selectedCategory === category.id ? 'primary' : 'default'}
            variant={selectedCategory === category.id ? 'filled' : 'outlined'}
            sx={{
               bgcolor: selectedCategory === category.id ? '' : category.color,
               '&:hover': {
                  bgcolor: selectedCategory === category.id ? '' : alpha(category.color, 0.8),
               },
            }}
         />
      ))}
   </Box>
);

export default CategoryFilters;
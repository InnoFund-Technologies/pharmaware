import React from 'react';
import {Box, InputAdornment, Paper, TextField} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CategoryFilters from "@components/pointOfSale/filter/categotyFilters";
import ProductGrid from "@components/pointOfSale/filter/productGrid";
import PrescriptionTable from "@components/pointOfSale/prescriptionTable";

interface ProductSearchProps {
   searchTerm: string;
   setSearchTerm: (term: string) => void;
   currentTab: number;
   selectedCategory: number;
   setSelectedCategory: (category: number) => void;
   products: any[];
   prescriptions: any[];
   addToCart: (product: any, isPrescription?: boolean) => void;
}

const ProductSearch: React.FC<ProductSearchProps> = (
   {
      searchTerm,
      setSearchTerm,
      currentTab,
      selectedCategory,
      setSelectedCategory,
      products,
      prescriptions,
      addToCart,
   }) => (
   <Paper sx={{p: 2, mb: 2}}>
      <Box sx={{display: 'flex', mb: 2}}>
         <TextField
            fullWidth
            placeholder={currentTab === 0 ? 'Search products...' : 'Search prescriptions...'}
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            slotProps={{
               input: {
                  startAdornment: (
                     <InputAdornment position="start">
                        <SearchIcon/>
                     </InputAdornment>
                  ),
               },
            }}
         />
      </Box>
      <Box role="tabpanel" hidden={currentTab !== 0} id="tabpanel-0">
         <CategoryFilters selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
         <ProductGrid products={products} addToCart={addToCart}/>
      </Box>
      <Box role="tabpanel" hidden={currentTab !== 1} id="tabpanel-1">
         <PrescriptionTable prescriptions={prescriptions} addToCart={addToCart}/>
      </Box>
   </Paper>
);

export default ProductSearch;
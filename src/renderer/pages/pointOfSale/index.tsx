import React, {useRef, useState} from 'react';
import Container from '@components/ui/container';
import {Grid2} from '@mui/material';
import {CartItem, quickAccessProducts, waitingPrescriptions} from '@components/pointOfSale/data';
import NumPad from "@components/pointOfSale/numPad";
import POSActions from "@components/pointOfSale/posActions";
import CartTotals from "@components/pointOfSale/cartTotals";
import CartTable from "@components/pointOfSale/cartTable";
import ProductSearch from "@components/pointOfSale/productSearch";
import PaymentDialog from "@components/pointOfSale/paymentDialog";
import NumPadDialog from "@components/pointOfSale/numPadDialog";
import PageHeader from "@components/ui/pageHeader";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

export default function PointOfSale() {
   // State and logic remain the same as in the original code
   const [cartItems, setCartItems] = useState<CartItem[]>([]);
   const [searchTerm, setSearchTerm] = useState('');
   const [selectedCategory, setSelectedCategory] = useState(0);
   const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
   const [paymentMethod, setPaymentMethod] = useState('cash');
   const [amountTendered, setAmountTendered] = useState('');
   const [currentTab, setCurrentTab] = useState(0);
   const [numPadValue, setNumPadValue] = useState('');
   const [numPadTarget, setNumPadTarget] = useState<{ type: string; id?: number } | null>(null);
   const [numPadDialogOpen, setNumPadDialogOpen] = useState(false);
   const numPadInputRef = useRef<HTMLInputElement>(null);

   // Calculate totals
   const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
   const discountTotal = cartItems.reduce((sum, item) => {
      if (item.discountType === 'amount') {
         return sum + (item.discount || 0);
      } else {
         // Percentage discount
         return sum + item.price * item.quantity * (item.discount / 100);
      }
   }, 0);

   const tax = subtotal * 0.05; // 5% tax rate
   const total = subtotal - discountTotal + tax;
   const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

   // Format currency with dinero.js utility helper function
   const formatMoney = (amount: number) => {
      return new Intl.NumberFormat('en-US', {
         style: 'currency',
         currency: 'USD',
         minimumFractionDigits: 2,
      }).format(amount);
   };

   // Handle adding product to cart
   const addToCart = (product: any, isPrescription = false) => {
      const existingItemIndex = cartItems.findIndex((item) => item.id === product.id);

      if (existingItemIndex !== -1) {
         // Product already in cart, increase quantity
         const updatedCart = [...cartItems];
         updatedCart[existingItemIndex].quantity += 1;
         setCartItems(updatedCart);
      } else {
         // Add new product to cart
         setCartItems([
            ...cartItems,
            {
               ...product,
               quantity: 1,
               discount: 0,
               discountType: 'amount',
               prescription: isPrescription,
               rxNumber: product.rxNumber || '',
            },
         ]);
      }
   };

   // Handle removing product from cart
   const removeFromCart = (productId: number) => {
      setCartItems(cartItems.filter((item) => item.id !== productId));
   };

   // Handle quantity change
   const updateQuantity = (productId: number, newQuantity: number) => {
      if (newQuantity < 1) return;

      const updatedCart = cartItems.map((item) =>
         item.id === productId ? {...item, quantity: newQuantity} : item
      );
      setCartItems(updatedCart);
   };

   // Handle discount change
   const updateDiscount = (productId: number, discountValue: string | number) => {
      const updatedCart = cartItems.map((item) =>
         item.id === productId
            ? {
               ...item,
               discount: typeof discountValue === 'string' ? parseFloat(discountValue) || 0 : discountValue,
            }
            : item
      );
      setCartItems(updatedCart);
   };

   // Handle discount type change
   const updateDiscountType = (productId: number, discountType: 'amount' | 'percentage') => {
      const updatedCart = cartItems.map((item) =>
         item.id === productId ? {...item, discountType} : item
      );
      setCartItems(updatedCart);
   };

   // Calculate item total with discount
   const calculateItemTotal = (item: CartItem) => {
      const subtotal = item.price * item.quantity;
      if (item.discountType === 'amount') {
         return subtotal - (item.discount || 0);
      } else {
         return subtotal - subtotal * (item.discount / 100);
      }
   };

   // Handle NumPad input
   const handleNumPadClick = (value: string) => {
      if (value === 'backspace') {
         setNumPadValue((prev) => prev.slice(0, -1));
      } else if (value === 'clear') {
         setNumPadValue('');
      } else if (value === 'enter') {
         applyNumPadValue();
         setNumPadDialogOpen(false);
      } else {
         // Don't allow multiple decimal points
         if (value === '.' && numPadValue.includes('.')) return;
         setNumPadValue((prev) => prev + value);
      }
   };

   // Apply NumPad value to the appropriate target
   const applyNumPadValue = () => {
      if (!numPadTarget) return;

      const value = parseFloat(numPadValue);
      if (isNaN(value)) return;

      if (numPadTarget.type === 'tendered') {
         setAmountTendered(value.toString());
      } else if (numPadTarget.type === 'discount' && numPadTarget.id) {
         updateDiscount(numPadTarget.id, value);
      } else if (numPadTarget.type === 'quantity' && numPadTarget.id) {
         updateQuantity(numPadTarget.id, value);
      }

      setNumPadValue('');
   };

   // Open NumPad dialog
   const openNumPad = (type: string, id?: number, initialValue?: string) => {
      setNumPadTarget({type, id});
      setNumPadValue(initialValue || '');
      setNumPadDialogOpen(true);
   };

   // Filter products based on search and category
   const filteredProducts = quickAccessProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 0 || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
   });

   // Filter prescriptions based on search
   const filteredPrescriptions = waitingPrescriptions.filter(
      (rx) =>
         rx.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
         rx.medication.toLowerCase().includes(searchTerm.toLowerCase()) ||
         rx.rxNumber.toLowerCase().includes(searchTerm.toLowerCase())
   );

   return (
      <Container sx={{pt: 0}}>
         <PageHeader
            sticky
            header={"Pharmacy Point of Sale"}
            icon={<PointOfSaleIcon/>}
            action={{
               startIcon: <ShoppingBagIcon/>,
               disabled: cartItems.length > 0,
               label: 'Process Transaction',
               cb: () => setPaymentDialogOpen(true)
            }}
         />
         <Grid2 container spacing={2}>
            <Grid2 size={{xs: 8}}>
               <ProductSearch
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  currentTab={currentTab}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  products={filteredProducts}
                  prescriptions={filteredPrescriptions}
                  addToCart={addToCart}
               />
               <CartTable
                  cartItems={cartItems}
                  removeFromCart={removeFromCart}
                  updateQuantity={updateQuantity}
                  updateDiscount={updateDiscount}
                  updateDiscountType={updateDiscountType}
                  calculateItemTotal={calculateItemTotal}
                  openNumPad={openNumPad}
                  formatMoney={formatMoney}
               />
               <CartTotals
                  subtotal={subtotal}
                  discountTotal={discountTotal}
                  tax={tax}
                  total={total}
                  totalItems={totalItems}
                  formatMoney={formatMoney}
               />
            </Grid2>
            <Grid2 size={{xs: 4}}>
               <POSActions cartItems={cartItems} setCartItems={setCartItems}/>
               <NumPad
                  numPadValue={numPadValue}
                  setNumPadValue={setNumPadValue}
                  handleNumPadClick={handleNumPadClick}
                  numPadInputRef={numPadInputRef}
               />
            </Grid2>
         </Grid2>
         <PaymentDialog
            open={paymentDialogOpen}
            onClose={() => setPaymentDialogOpen(false)}
            total={total}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            amountTendered={amountTendered}
            setAmountTendered={setAmountTendered}
            openNumPad={openNumPad}
            formatMoney={formatMoney}
            completePayment={() => {
               setCartItems([]);
               setPaymentDialogOpen(false);
               setAmountTendered('');
            }}
         />
         <NumPadDialog
            open={numPadDialogOpen}
            onClose={() => setNumPadDialogOpen(false)}
            numPadValue={numPadValue}
            setNumPadValue={setNumPadValue}
            numPadTarget={numPadTarget}
            cartItems={cartItems}
            handleNumPadClick={handleNumPadClick}
            applyNumPadValue={applyNumPadValue}
         />
      </Container>
   );
}
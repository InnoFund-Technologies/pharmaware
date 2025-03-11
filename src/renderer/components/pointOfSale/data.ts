import { alpha } from '@mui/material';
import { blue, green, grey } from '@mui/material/colors';

export interface CartItem {
   id: number;
   name: string;
   price: number;
   quantity: number;
   discount: number;
   discountType: 'amount' | 'percentage';
   category: number;
   prescription?: boolean;
   rxNumber?: string;
}

export const muteColor = (color: string, opacity = 0.3) => alpha(color, opacity);

export const productCategories = [
   { id: 1, name: 'Prescription', color: muteColor(blue[500]) },
   { id: 2, name: 'OTC Medicines', color: muteColor(green[500]) },
   { id: 3, name: 'Health & Wellness', color: muteColor(grey[500]) },
   { id: 4, name: 'First Aid', color: muteColor('#ff9999') },
];

export const quickAccessProducts = [
   { id: 1, name: 'Paracetamol', price: 5.99, category: 2 },
   { id: 2, name: 'Ibuprofen', price: 7.49, category: 2 },
   { id: 3, name: 'Cetirizine', price: 9.99, category: 2 },
   { id: 4, name: 'Multivitamin', price: 15.99, category: 3 },
   { id: 5, name: 'Bandages', price: 4.99, category: 4 },
   { id: 6, name: 'Antiseptic', price: 6.99, category: 4 },
];

export const waitingPrescriptions = [
   { id: 101, rxNumber: 'RX12345', patientName: 'John Smith', medication: 'Lisinopril 10mg', price: 24.99, status: 'ready', insuranceCovered: 15.0 },
   { id: 102, rxNumber: 'RX12346', patientName: 'Mary Johnson', medication: 'Atorvastatin 20mg', price: 32.5, status: 'ready', insuranceCovered: 25.0 },
   { id: 103, rxNumber: 'RX12347', patientName: 'Robert Brown', medication: 'Metformin 500mg', price: 18.75, status: 'ready', insuranceCovered: 10.5 },
   { id: 104, rxNumber: 'RX12348', patientName: 'Susan Williams', medication: 'Levothyroxine 50mcg', price: 15.99, status: 'ready', insuranceCovered: 12.0 },
   { id: 105, rxNumber: 'RX12349', patientName: 'James Davis', medication: 'Sertraline 100mg', price: 22.99, status: 'ready', insuranceCovered: 18.25 },
];
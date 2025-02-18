export interface Drug {
  id: string;
  name: string;
  genericName: string;
  manufacturer: string;
  price: number;
  quantity: number;
  expiryDate: string;
  category: string;
  description?: string;
}

export const sampleDrugs: Drug[] = [
  {
    id: "d1",
    name: "Paracetamol",
    genericName: "Acetaminophen",
    manufacturer: "GSK",
    price: 5.99,
    quantity: 100,
    expiryDate: "2024-12-31",
    category: "Pain Relief",
    description: "Common pain reliever and fever reducer"
  },
  {
    id: "d2",
    name: "Amoxicillin",
    genericName: "Amoxicillin",
    manufacturer: "Pfizer",
    price: 12.99,
    quantity: 50,
    expiryDate: "2024-06-30",
    category: "Antibiotics",
    description: "Broad-spectrum antibiotic"
  },
  {
    id: "d3",
    name: "Lisinopril",
    genericName: "Lisinopril",
    manufacturer: "Merck",
    price: 15.99,
    quantity: 75,
    expiryDate: "2024-09-30",
    category: "Blood Pressure",
    description: "ACE inhibitor for high blood pressure"
  }
];

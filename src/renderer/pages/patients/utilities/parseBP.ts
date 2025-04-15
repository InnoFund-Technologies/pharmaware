import {amber, blue, green, orange, red} from "@mui/material/colors";

interface BPCategory {
   range: [number, number]; // [systolic, diastolic]
   label: string;
   color: string;
   severity?: 'normal' | 'warning' | 'error';
}

// Define blood pressure categories according to standard guidelines
const BP_CATEGORIES: Record<string, BPCategory> = {
   normal: {
      range: [0, 120], // Systolic up to 120 AND diastolic up to 80
      label: 'Normal',
      color: green[500],
      severity: 'normal'
   },
   elevated: {
      range: [120, 130], // Systolic 120-129 AND diastolic less than 80
      label: 'Elevated',
      color: blue[400],
      severity: 'normal'
   },
   hypertension1: {
      range: [130, 140], // Systolic 130-139 OR diastolic 80-89
      label: 'Stage 1 Hypertension',
      color: amber[500],
      severity: 'warning'
   },
   hypertension2: {
      range: [140, 180], // Systolic 140+ OR diastolic 90+
      label: 'Stage 2 Hypertension',
      color: orange[600],
      severity: 'warning'
   },
   hypertensiveCrisis: {
      range: [180, 999], // Systolic 180+ OR diastolic 120+
      label: 'Hypertensive Crisis',
      color: red[600],
      severity: 'error'
   }
};

// Function to determine BP category
const getBPCategory = (systolic: number, diastolic: number): BPCategory => {
   if (systolic >= 180 || diastolic >= 120) {
      return BP_CATEGORIES.hypertensiveCrisis;
   } else if (systolic >= 140 || diastolic >= 90) {
      return BP_CATEGORIES.hypertension2;
   } else if (systolic >= 130 || diastolic >= 80) {
      return BP_CATEGORIES.hypertension1;
   } else if (systolic >= 120 && diastolic < 80) {
      return BP_CATEGORIES.elevated;
   } else {
      return BP_CATEGORIES.normal;
   }
};

// Parse BP value from string format (e.g. "124/80")
export const parseBP = (bpString?: string): { systolic: number, diastolic: number, category: BPCategory } | null => {
   if (!bpString) return null;

   const parts = bpString.split('/');
   if (parts.length !== 2) return null;

   const systolic = parseInt(parts[0], 10);
   const diastolic = parseInt(parts[1], 10);

   if (isNaN(systolic) || isNaN(diastolic)) return null;

   return {systolic, diastolic, category: getBPCategory(systolic, diastolic)};
}
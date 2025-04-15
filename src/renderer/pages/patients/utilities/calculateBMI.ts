import {amber, blue, green, orange, red} from "@mui/material/colors";

interface BMICategory {
   range: [number, number];
   label: string;
   color: string;
}

type GENDER = "MALE" | "FEMALE";

interface BMIResult {
   value: number;
   category: BMICategory;
   healthyRange: string;
   gender: GENDER;
   age: number;
   percentile?: number; // For children
}

const WHO_BMI_CATEGORIES: Record<string, BMICategory> = {
   underweight: {
      range: [0, 18.4],
      label: 'Underweight',
      color: amber[300],
   },
   normal: {
      range: [18.5, 24.9],
      label: 'Normal weight',
      color: green[400],
   },
   overweight: {
      range: [25, 29.9],
      label: 'Overweight',
      color: orange[500],
   },
   obese1: {
      range: [30, 34.9],
      label: 'Obese Class I',
      color: red[300],
   },
   obese2: {
      range: [35, 39.9],
      label: 'Obese Class II',
      color: red[500],
   },
   obese3: {
      range: [40, Infinity],
      label: 'Obese Class III',
      color: red[700],
   }
};

// More detailed age-specific healthy BMI ranges
const AGE_ADJUSTMENTS = {
   child: { // Under 18
      min: 5, // These are percentile values, not absolute BMI
      max: 85
   },
   youngAdult: { // 18-24
      min: 18.5,
      max: 24.9
   },
   adult: { // 25-34
      min: 18.5,
      max: 24.9
   },
   midAdult: { // 35-44
      min: 19,
      max: 25
   },
   olderAdult: { // 45-64
      min: 20,
      max: 26
   },
   elderly: { // 65-74
      min: 22,
      max: 27
   },
   seniorElderly: { // 75+
      min: 23,
      max: 28
   }
};

// Simplified child BMI percentiles (in practice, these would be more detailed)
const CHILD_BMI_PERCENTILES = {
   male: {
      // Age: [5th percentile, 15th percentile, 85th percentile, 95th percentile]
      5: [13.8, 14.0, 16.8, 18.2],
      10: [14.2, 14.5, 19.4, 22.2],
      15: [16.0, 16.5, 22.7, 25.9]
      // More age values would be needed for proper implementation
   },
   female: {
      5: [13.5, 13.8, 16.8, 18.3],
      10: [14.0, 14.4, 19.8, 22.8],
      15: [15.5, 16.0, 23.3, 27.0]
      // More age values would be needed for proper implementation
   }
};

// Child BMI categories
const CHILD_BMI_CATEGORIES: Record<string, BMICategory> = {
   underweight: {
      range: [0, 5], // percentile
      label: 'Underweight',
      color: amber[300],
   },
   normalLow: {
      range: [5, 15], // percentile
      label: 'Low normal weight',
      color: blue[200],
   },
   normal: {
      range: [15, 85], // percentile
      label: 'Normal weight',
      color: green[400],
   },
   overweight: {
      range: [85, 95], // percentile
      label: 'Overweight',
      color: orange[500],
   },
   obese: {
      range: [95, 100], // percentile
      label: 'Obese',
      color: red[500],
   }
};
function getAgeGroup(age: number): keyof typeof AGE_ADJUSTMENTS {
   if (age < 18) return 'child';
   if (age < 25) return 'youngAdult';
   if (age < 35) return 'adult';
   if (age < 45) return 'midAdult';
   if (age < 65) return 'olderAdult';
   if (age < 75) return 'elderly';
   return 'seniorElderly';
}

function getClosestAge(age: number): number {
   const availableAges = [5, 10, 15];
   return availableAges.reduce((prev, curr) =>
      Math.abs(curr - age) < Math.abs(prev - age) ? curr : prev
   );
}

function estimatePercentile(
   bmiValue: number,
   gender: GENDER,
   age: number
): number {
   const closestAge = getClosestAge(age);
   const percentiles = CHILD_BMI_PERCENTILES[gender][closestAge];

   // If BMI is below the 5th percentile
   if (bmiValue < percentiles[0]) return 3; // Approximate as 3rd percentile

   // If BMI is above the 95th percentile
   if (bmiValue > percentiles[3]) return 97; // Approximate as 97th percentile

   // Determine which percentile range the BMI falls in
   for (let i = 0; i < percentiles.length - 1; i++) {
      if (bmiValue >= percentiles[i] && bmiValue <= percentiles[i + 1]) {
         // Linearly interpolate between the percentile points
         const lowerPercentile = i === 0 ? 5 : i === 1 ? 15 : 85;
         const upperPercentile = i === 0 ? 15 : i === 1 ? 85 : 95;

         const percentileRange = upperPercentile - lowerPercentile;
         const bmiRange = percentiles[i + 1] - percentiles[i];
         const bmiPosition = bmiValue - percentiles[i];

         // Calculate the estimated percentile
         return lowerPercentile + (bmiPosition / bmiRange) * percentileRange;
      }
   }

   // Fallback if not found in ranges (shouldn't happen)
   return 50;
}

function getChildBMICategory(percentile: number): BMICategory {
   for (const key in CHILD_BMI_CATEGORIES) {
      const [min, max] = CHILD_BMI_CATEGORIES[key].range;
      if (percentile >= min && percentile < max) {
         return CHILD_BMI_CATEGORIES[key];
      }
   }
   return CHILD_BMI_CATEGORIES.normal; // Default fallback
}

export function calculateBMI(
   {
      age,
      gender,
      height,
      weight
   }: {
      weight?: number,
      height?: number,
      age: number,
      gender: GENDER
   }
): BMIResult | undefined {
   // Input validation
   if (!weight || !height || weight <= 0 || height <= 0 || age <= 0) {
      const category = getChildBMICategory(50);
      return {age, value: 0, percentile: 0, healthyRange: '', gender, category};
   }

   // Convert height from cm to meters
   const heightM = height / 100;
   const bmiValue = Math.round((weight / (heightM * heightM)) * 10) / 10;

   // Determine age group
   const ageGroup = getAgeGroup(age);

   // Special handling for children
   if (ageGroup === 'child') {
      // Calculate percentile for child's BMI
      const percentile = estimatePercentile(bmiValue, gender, age);

      // Get the appropriate category based on percentile
      const category = getChildBMICategory(percentile);

      return {
         value: bmiValue,
         category,
         healthyRange: `15th-85th percentile`,
         gender,
         age,
         percentile
      };
   }

   // Adult BMI calculation
   let category: BMICategory = WHO_BMI_CATEGORIES.underweight;
   for (const key in WHO_BMI_CATEGORIES) {
      const [min, max] = WHO_BMI_CATEGORIES[key].range;
      if (bmiValue >= min && bmiValue <= max) {
         category = WHO_BMI_CATEGORIES[key];
         break;
      }
   }

   // Gender-specific adjustments could be added here
   // For example, some research suggests men might have slightly different healthy ranges

   const healthyRange = `${AGE_ADJUSTMENTS[ageGroup].min.toFixed(1)}-${AGE_ADJUSTMENTS[ageGroup].max.toFixed(1)}`;

   return {
      value: bmiValue,
      category,
      healthyRange,
      gender,
      age
   };
}
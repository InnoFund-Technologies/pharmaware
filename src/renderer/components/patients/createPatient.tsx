import React, {FormEvent, useCallback, useMemo, useRef, useState} from 'react';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import {Add as AddIcon, Delete as DeleteIcon} from '@mui/icons-material';
import dayjs from "dayjs";
import {IPatient} from "@src/types";
import PhysicianPicker from "@components/patients/physicianPicker";
import {useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {useSnackbar} from "@components/ui/snackbar";
import {Box, Button, Card, CardContent, CardHeader, Divider, Grid, IconButton, TextField} from '@mui/material';
import Select from "@components/ui/select";
import WorldCitiesPicker from "@components/pickers/worldCitiesPicker";
import Autocomplete from "@mui/material/Autocomplete";
import PhoneNumber from "@components/patients/phoneNumber";
import MaskedInput from "@components/ui/maskedInput";
import PatientPicker from "@components/patients/patientPicker";

interface FormPatient extends IPatient {
   addresses: { house: string; cityId: number; countryIso2: string }[];
}

interface Props {
   onSubmit: (values: FormPatient) => Promise<void>;
   value?: FormPatient;
}

const relationships = [
   {value: "SPOUSE", label: "Spouse"},
   {value: "PARTNER", label: "Partner"},
   {value: "PARENT", label: "Parent"},
   {value: "CHILD", label: "Child"},
   {value: "SIBLING", label: "Sibling"},
   {value: "GRANDPARENT", label: "Grandparent"},
   {value: "GRANDCHILD", label: "Grandchild"},
   {value: "AUNT", label: "Aunt"},
   {value: "UNCLE", label: "Uncle"},
   {value: "NIECE", label: "Niece"},
   {value: "NEPHEW", label: "Nephew"},
   {value: "COUSIN", label: "Cousin"},
   {value: "GUARDIAN", label: "Guardian"},
   {value: "FRIEND", label: "Friend"},
   {value: "OTHER", label: "Other"}
]

const religions = [
   {value: "CHRISTIANITY", label: "Christianity"},
   {value: "ISLAM", label: "Islam"},
   {value: "HINDUISM", label: "Hinduism"},
   {value: "BUDDHISM", label: "Buddhism"},
   {value: "JUDAISM", label: "Judaism"},
   {value: "SIKHISM", label: "Sikhism"},
   {value: "JAINISM", label: "Jainism"},
   {value: "BAHAI_FAITH", label: "Bahá'í Faith"},
   {value: "SHINTO", label: "Shinto"},
   {value: "TAOISM", label: "Taoism"},
   {value: "ZOROASTRIANISM", label: "Zoroastrianism"},
   {value: "AFRICAN_TRADITIONAL", label: "African Traditional"},
   {value: "NATIVE_AMERICAN", label: "Native American Religion"},
   {value: "ABORIGINAL", label: "Australian Aboriginal"},
   {value: "ATHEIST", label: "Atheist"},
   {value: "AGNOSTIC", label: "Agnostic"},
   {value: "SECULAR", label: "Secular/Nonreligious"},
   {value: "HUMANIST", label: "Humanist"},
   {value: "PAGAN", label: "Pagan"},
   {value: "WICCAN", label: "Wiccan"},
   {value: "RASTAFARI", label: "Rastafari"},
   {value: "UNITARIAN", label: "Unitarian Universalism"},
   {value: "SPIRITUAL", label: "Spiritual but not Religious"},
   {value: "OTHER", label: "Other"},
   {value: "PREFER_NOT_TO_SAY", label: "Prefer Not to Say"}
];

const languages = [
   {value: "ENGLISH", label: "English"},
   {value: "SPANISH", label: "Spanish"},
   {value: "FRENCH", label: "French"},
   {value: "MANDARIN", label: "Mandarin Chinese"},
   {value: "HINDI", label: "Hindi"},
   {value: "ARABIC", label: "Arabic"},
   {value: "BENGALI", label: "Bengali"},
   {value: "PORTUGUESE", label: "Portuguese"},
   {value: "RUSSIAN", label: "Russian"},
   {value: "JAPANESE", label: "Japanese"},
   {value: "GERMAN", label: "German"},
   {value: "SWAHILI", label: "Swahili"},
   {value: "SHONA", label: "Shona"},
   {value: "ZULU", label: "Zulu"},
   {value: "YORUBA", label: "Yoruba"},
   {value: "HAUSA", label: "Hausa"},
   {value: "AMHARIC", label: "Amharic"},
   {value: "TURKISH", label: "Turkish"},
   {value: "ITALIAN", label: "Italian"},
   {value: "KOREAN", label: "Korean"},
   {value: "VIETNAMESE", label: "Vietnamese"},
   {value: "DUTCH", label: "Dutch"},
   {value: "POLISH", label: "Polish"},
   {value: "URDU", label: "Urdu"},
   {value: "PERSIAN", label: "Persian (Farsi)"},
   {value: "TAMIL", label: "Tamil"},
   {value: "SIGN_LANGUAGE", label: "Sign Language"},
   {value: "OTHER", label: "Other"}
];

const CreatePatient = (props: Props) => {
   const ref = useRef(0);
   const {onSubmit, value = null} = props;
   const user = useAppSelector((state) => state.auth.user);
   const snackbar = useSnackbar();
   const initialAddressState = {house: '', cityId: -1, countryIso2: ''};
   const {closeModal} = useDispatchAction()
   const patient = useMemo<FormPatient | null>(() => value, [value]);

   const [addresses, setAddresses] = useState<FormPatient['addresses']>([initialAddressState]);

   const [relatives, setRelatives] = useState<Partial<number[]>>([]);
   const [medicalRecord, setMedicalRecord] = useState<Partial<FormPatient['medicalRecord']>>({});

   const [errors, setErrors] = useState<FormPatient | Record<string, number | string | object | null>>({});

   const relationship = useMemo(() => relationships.find((r) => r.value === patient?.nextOfKin?.relationship), [patient])
   const religion = useMemo(() => religions.find((r) => r.value === patient?.religion), [patient])
   const primaryLanguage = useMemo(() => languages.find((r) => r.value === patient?.primaryLanguage), [patient])

   const handleMedicalRecordChange = useCallback((id: number) => {

      setMedicalRecord({...medicalRecord, physicianId: id});

      if (errors['medicalRecord.physicianId']) {
         setErrors({...errors, ['medicalRecord.physicianId']: null});
      }
   }, []);

   const addAddress = useCallback(() => {
      setAddresses((addresses) => [...addresses, initialAddressState]);
   }, [initialAddressState]);

   const removeAddress = useCallback((index: number) => {
      if (addresses.length > 0) {
         const newAddresses = [...addresses];
         newAddresses.splice(index, 1);
         setAddresses(newAddresses);
      }
   }, []);

   const transformFormData = useCallback((flatObj: FormPatient) => {
      const nestedObj = {} as FormPatient;
      for (const [key, value] of Object.entries(flatObj)) {
         // Handle addresses array
         if (key.startsWith('addresses[')) {
            const match = key.match(/addresses\[(\d+)]\.(.+)/);
            if (match) {
               const index = match[1];
               const prop = match[2];

               if (!nestedObj.addresses) {
                  nestedObj.addresses = [];
               }

               if (!nestedObj.addresses[index]) {
                  nestedObj.addresses[index] = {};
               }

               switch (prop) {
                  case 'city':
                     nestedObj.addresses[index].cityId = addresses[index].cityId;
                     break;
                  case 'country':
                     nestedObj.addresses[index].countryIso2 = addresses[index].countryIso2;
                     break;
                  default:
                     nestedObj.addresses[index][prop] = value;
               }
            }
         } else if (['phoneCode', 'mobile'].includes(key)) {
            nestedObj.mobile = `${flatObj['phoneCode']}.${flatObj.mobile?.replace(/\s/g, '')}`;
         }

         // Handle medicalRecord properties
         else if (key.startsWith('medicalRecord.')) {
            const prop = key.split('medicalRecord.')[1];

            if (!nestedObj.medicalRecord) {
               nestedObj.medicalRecord = {} as FormPatient['medicalRecord'];
            }

            if (['weight', 'height'].includes(prop)) {
               (nestedObj.medicalRecord as object)[prop] = Number(value);
            } else {
               (nestedObj.medicalRecord as object)[prop] = value;
            }
         }
         // Handle nextOfKin properties
         else if (key.startsWith('nextOfKin.')) {
            const prop = key.split('nextOfKin.')[1];

            if (!nestedObj.nextOfKin) {
               nestedObj.nextOfKin = {} as FormPatient['nextOfKin'];
            }

            if (prop === 'relationship') {
               (nestedObj.nextOfKin as object)[prop] = value.toUpperCase();
            } else {
               (nestedObj.nextOfKin as object)[prop] = value;
            }
         }
         // Handle all other properties
         else {
            nestedObj[key] = value;
         }
      }

      Object.assign(nestedObj, {relatives});

      return nestedObj;
   }, [addresses])

   // Usage in your validation function
   const validate = useCallback((formData: FormPatient) => {
      const newErrors = {} as Record<string, string>;

      // Patient validation
      if (!formData.name) newErrors.name = 'Name is required.';
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required.';
      if (!formData.gender) newErrors.gender = 'Gender is required.';
      if (!formData.maritalStatus) newErrors.maritalStatus = 'Marital status is required.';
      if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
         newErrors.email = 'Invalid email format.';
      }

      // Address validation
      formData.addresses?.forEach((address, index) => {
         if (!address.house) newErrors[`addresses[${index}].house`] = 'House/Street is required.';
         if (!address.cityId) newErrors[`addresses[${index}].city`] = 'City is required.';
         if (!address.countryIso2) newErrors[`addresses[${index}].country`] = 'Country is required.';
      });

      // Next of kin validation
      if (!formData.nextOfKin?.name) newErrors['nextOfKin.name'] = 'Next of kin name is required.';
      if (!formData.nextOfKin?.telephone) newErrors['nextOfKin.telephone'] = 'Next of kin telephone is required.';

      // Medical record validation
      if (!formData.medicalRecord?.weight) newErrors['medicalRecord.weight'] = 'Weight is required.';
      if (!formData.medicalRecord?.height) newErrors['medicalRecord.height'] = 'Height is required.';
      if (!formData.medicalRecord?.bloodPressure) newErrors['medicalRecord.bloodPressure'] = 'Blood pressure is required.';
      if (!formData.medicalRecord?.physicianId) newErrors['medicalRecord.physicianId'] = 'Physician is required.';
      if (!formData.medicalRecord?.lastVisit) newErrors['medicalRecord.lastVisit'] = 'Last visit date is required.';

      setErrors(newErrors);
      return Object.values(newErrors).every(value => !value);
   }, [transformFormData]);

   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!user) return;

      // Get form data from the form element
      const formElement = event.currentTarget;
      const formData = new FormData(formElement);

      // Convert FormData to a plain object
      const flatFormData = {medicalRecord: {physicianId: medicalRecord?.physicianId}} as FormPatient;
      formData.forEach((value, key) => {
         flatFormData[key] = value;
      })
      const transFormData = transformFormData(flatFormData);
      transFormData.addedBy = user.id;

      if (validate(transFormData)) {
         onSubmit(transFormData).then(() => {
            closeModal()
            snackbar.success('Patient added successfully.');
         }).catch((error) => {
            snackbar.error(error.message);
            const newErrors = {...errors};

            if (error.details) {
               error.details.forEach(({message, field}) => {
                  newErrors[field] = message;
               });
            }

            setErrors(newErrors);
         });
      }
   }
   ref.current += 1
   console.log('rendered!', ref.current);

   const handleChange = (key: string) => () => {
      if (errors[key]) {
         setErrors((errors) => ({...errors, [key]: null}));
      }
   }

   return (
      <form onSubmit={handleSubmit} noValidate>
         <Card>
            <CardHeader title="Patient Information"/>
            <Divider/>
            <CardContent>
               <Grid container spacing={3}>
                  <Grid size={{md: 2, xs: 12}}>
                     <Select
                        name="prefix"
                        defaultValue={patient?.prefix ?? ''}
                        onChange={handleChange('prefix')}
                        label="Prefix"
                        options={[
                           {value: 'Mr', label: 'Mr'},
                           {value: 'Mrs', label: 'Mrs'},
                           {value: 'Ms', label: 'Ms'},
                           {value: 'Dr', label: 'Dr'},
                        ]}
                     />
                  </Grid>
                  <Grid size={{md: 6, xs: 12}}>
                     <TextField
                        label="Full Name"
                        name="name"
                        onChange={handleChange('name')}
                        required
                        defaultValue={patient?.name}
                        error={!!errors.name}
                        helperText={errors.name as string}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <TextField
                        label="Suffix"
                        name="suffix"
                        onChange={handleChange('suffix')}
                        defaultValue={patient?.suffix}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <DatePicker
                        label="Date of Birth"
                        defaultValue={dayjs(patient?.dateOfBirth)}
                        openTo="year"
                        views={['year', 'month', 'day']}
                        disableFuture
                        name="dateOfBirth"
                        slotProps={{
                           textField: {
                              margin: 'dense',
                              error: !!errors.dateOfBirth,
                              helperText: errors.dateOfBirth as string,
                              fullWidth: true,
                              onChange: handleChange('dateOfBirth')
                           }
                        }}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <Select
                        name="gender"
                        defaultValue={patient?.gender ?? ''}
                        onChange={handleChange('gender')}
                        error={!!errors.gender}
                        helperText={errors.gender as string}
                        label="Gender"
                        options={[
                           {value: 'MALE', label: 'Male'},
                           {value: 'FEMALE', label: 'Female'},
                        ]}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <Select
                        name="maritalStatus"
                        defaultValue={patient?.maritalStatus ?? ''}
                        onChange={handleChange('maritalStatus')}
                        label="Marital Status"
                        error={!!errors.maritalStatus}
                        helperText={errors.maritalStatus as string}
                        options={[
                           {value: 'SINGLE', label: 'Single'},
                           {value: 'MARRIED', label: 'Married'},
                           {value: 'DIVORCED', label: 'Divorced'},
                           {value: 'Widowed', label: 'Widowed'},
                        ]}
                     />
                  </Grid>
                  <Grid size={{md: 6, xs: 12}}>
                     <Autocomplete
                        options={languages}
                        getOptionLabel={(option) => option?.label}
                        renderInput={(params) =>
                           <TextField
                              {...params}
                              error={!!errors.primaryLanguage}
                              helperText={errors.primaryLanguage as string}
                              name="primaryLanguage"
                              label="Primary Language"/>}
                        onChange={handleChange('primaryLanguage')}
                        defaultValue={primaryLanguage}
                     />
                  </Grid>
                  <Grid size={{md: 6, xs: 12}}>
                     <Autocomplete
                        options={religions}
                        getOptionLabel={(option) => option?.label}
                        renderInput={(params) =>
                           <TextField
                              {...params}
                              error={!!errors.religion}
                              helperText={errors.religion as string}
                              name="religion"
                              label="Religion"/>}
                        onChange={handleChange('religion')}
                        defaultValue={religion}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <PhoneNumber
                        name="mobile"
                        label="Mobile number"
                        error={!!errors.mobile}
                        helperText={errors.mobile as string}
                        onChange={handleChange('mobile')}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <TextField
                        label="Email"
                        name="email"
                        onChange={handleChange('email')}
                        defaultValue={patient?.email}
                        error={!!errors.email}
                        helperText={errors.email as string}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <TextField
                        label="Health Telephone"
                        name="healthTelephone"
                        error={!!errors.healthTelephone}
                        onChange={handleChange('healthTelephone')}
                        defaultValue={patient?.healthTelephone}
                        helperText={errors.healthTelephone as string}
                     />
                  </Grid>
               </Grid>
            </CardContent>
            <Divider/>

            <CardHeader
               title="Address Information"
               action={
                  <Button
                     color="primary"
                     disabled={addresses.length === 2}
                     startIcon={<AddIcon/>}
                     onClick={addAddress}
                  >
                     Add Address
                  </Button>
               }
            />
            <Divider/>
            <CardContent>
               {addresses.map((address, index) => (
                  <Box key={index} mb={index !== addresses.length - 1 ? 2 : 0}>
                     <Grid container spacing={3} alignItems="center">
                        <Grid size={{xs: 4}}>
                           <TextField
                              label="House/Street Address"
                              name={`addresses[${index}].house`}
                              onChange={handleChange(`addresses[${index}].house`)}
                              required
                              defaultValue={address.house}
                              error={!!errors[`addresses[${index}].house`]}
                              helperText={errors[`addresses[${index}].house`]}
                           />
                        </Grid>
                        <Grid size={{md: 7.25, xs: 12}}>
                           <WorldCitiesPicker
                              index={index}
                              onChange={(_, index, value) => {
                                 setAddresses((prevState) => {
                                    const prevAddresses = [...prevState]
                                    if (!value) {
                                       prevAddresses[index] = initialAddressState
                                    } else {
                                       prevAddresses[index] = {...prevAddresses[index], ...value}
                                    }
                                    return prevAddresses
                                 })
                              }}
                              slotProps={{
                                 country: {
                                    name: `addresses[${index}].country`,
                                    error: !!errors[`addresses[${index}].country`],
                                    helperText: errors[`addresses[${index}].country`],
                                    onChange: handleChange(`addresses[${index}].country`),
                                 },
                                 city: {
                                    name: `addresses[${index}].city`,
                                    error: !!errors[`addresses[${index}].city`],
                                    helperText: errors[`addresses[${index}].city`],
                                    onChange: handleChange(`addresses[${index}].city`),
                                 }
                              }}/>
                        </Grid>
                        <Grid size={{md: 0.5, xs: 12}}>
                           <IconButton
                              color="error"
                              disabled={addresses.length === 1}
                              onClick={() => removeAddress(index)}
                           >
                              <DeleteIcon/>
                           </IconButton>
                        </Grid>
                     </Grid>
                     {index !== addresses.length - 1 && <Divider sx={{my: 2}}/>}
                  </Box>
               ))}
            </CardContent>
            <Divider/>

            <CardHeader title="Next of Kin"/>
            <Divider/>
            <CardContent>
               <Grid container spacing={3}>
                  <Grid size={{md: 4, xs: 12}}>
                     <TextField
                        label="Name"
                        name="nextOfKin.name"
                        onChange={handleChange('nextOfKin.name')}
                        required
                        defaultValue={patient?.nextOfKin?.name}
                        sx={{textTransform: 'capitalize'}}
                        error={!!errors['nextOfKin.name']}
                        helperText={errors['nextOfKin.name']}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <TextField
                        label="Telephone"
                        name="nextOfKin.telephone"
                        onChange={handleChange('nextOfKin.telephone')}
                        required
                        defaultValue={patient?.nextOfKin?.telephone}
                        error={!!errors['nextOfKin.telephone']}
                        helperText={errors['nextOfKin.telephone']}
                     />
                  </Grid>
                  <Grid size={{md: 4, xs: 12}}>
                     <Autocomplete
                        options={relationships}
                        getOptionLabel={(option) => option?.label}
                        renderInput={(params) =>
                           <TextField {...params}
                                      error={!!errors['nextOfKin.relationship']}
                                      helperText={errors['nextOfKin.relationship']}
                                      name="nextOfKin.relationship" label="Relationship"/>}
                        onChange={handleChange('nextOfKin.relationship')}
                        defaultValue={relationship}

                     />
                  </Grid>
               </Grid>
            </CardContent>
            <Divider/>
            <CardHeader title="Medical Record"/>
            <Divider/>
            <CardContent>
               <Grid container spacing={3}>
                  <Grid size={{md: 3, xs: 12}}>
                     <MaskedInput
                        label="Weight (kg)"
                        format={"###"}
                        name="medicalRecord.weight"
                        onChange={handleChange('medicalRecord.weight')}
                        required
                        defaultValue={medicalRecord?.weight}
                        error={!!errors['medicalRecord.weight']}
                        helperText={errors['medicalRecord.weight']}
                     />
                  </Grid>
                  <Grid size={{md: 3, xs: 12}}>
                     <MaskedInput
                        label="Height (cm)"
                        format={"###"}
                        name="medicalRecord.height"
                        onChange={handleChange('medicalRecord.height')}
                        required
                        defaultValue={medicalRecord?.height}
                        error={!!errors['medicalRecord.height']}
                        helperText={errors['medicalRecord.height']}
                     />
                  </Grid>
                  <Grid size={{md: 3, xs: 12}}>
                     <MaskedInput
                        label="Blood Pressure"
                        format={"###/###"}
                        name="medicalRecord.bloodPressure"
                        onChange={handleChange('medicalRecord.bloodPressure')}
                        required
                        defaultValue={medicalRecord?.bloodPressure}
                        error={!!errors['medicalRecord.bloodPressure']}
                        helperText={errors['medicalRecord.bloodPressure']}
                     />
                  </Grid>
                  <Grid size={{md: 3, xs: 12}}>
                     <TextField
                        label="Medical Aid Number"
                        name="medicalRecord.medicalAidNumber"
                        onChange={handleChange('medicalRecord.medicalAidNumber')}
                        defaultValue={medicalRecord?.medicalAidNumber}
                     />
                  </Grid>
                  <Grid size={{md: 6, xs: 12}}>
                     <PhysicianPicker
                        value={medicalRecord?.physicianId}
                        onChange={(value) => {
                           if (value?.id) handleMedicalRecordChange(value.id)
                        }}
                     />
                  </Grid>
                  <Grid size={{md: 6, xs: 12}}>
                     <DatePicker
                        label="Last Visit Date"
                        name="medicalRecord.lastVisit"
                        defaultValue={dayjs(medicalRecord?.lastVisit)}
                        openTo="year"
                        views={['year', 'month', 'day']}
                        slotProps={{
                           textField: {
                              margin: 'dense',
                              error: !!errors['medicalRecord.lastVisit'],
                              helperText: errors['medicalRecord.lastVisit'],
                              fullWidth: true,
                              onChange: handleChange('medicalRecord.lastVisit')
                           }
                        }}
                     />
                  </Grid>
                  <Grid size={{xs: 12}} container spacing={12}>
                     <PatientPicker onChange={(_, newValue) => {
                        setRelatives(newValue.map(({id}) => id))
                     }}/>
                  </Grid>
                  <Grid size={{xs: 12}}>
                     <TextField
                        label="Medical Notes"
                        name="medicalRecord.notes"
                        multiline
                        rows={4}
                        onChange={handleChange('medicalRecord.notes')}
                        defaultValue={medicalRecord?.notes}
                     />
                  </Grid>
               </Grid>
            </CardContent>
            <Divider/>
            <Box
               sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  p: 2,
                  gap: 2
               }}
            >
               <Button
                  color="inherit"
                  variant="outlined"
                  onClick={() => closeModal()}
                  type="reset"
               >
                  Cancel
               </Button>
               <Button
                  color="primary"
                  variant="contained"
                  type="submit"
               >
                  Create Patient
               </Button>
            </Box>
         </Card>
      </form>
   );
};

export default CreatePatient;
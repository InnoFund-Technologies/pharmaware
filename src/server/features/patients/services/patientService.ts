import prisma from "@server/lib/prisma";
import {IPatient} from "@src/types";
import {TUpdatePatient} from "@features/patients/middleware/patientMiddleware";

export class PatientService {
   getPatient(id: number) {
      return prisma.patient.findUnique({
         where: {
            id,
         },
         include: {
            medicalRecord: true,
            prescriptions: true,
            addresses: true,
            sales: true,
         }
      });
   }

   async getPatients() {
      return prisma.patient.findMany({})
   }

   async deletePatient(id: number) {
      return prisma.patient.delete({
         where: {
            id
         }
      })
   }

   // Create a new drug
   async createPatient(patient: Omit<IPatient, 'id'>) {

      const {addresses, addedBy, nextOfKin, medicalRecord, patientId,...data} = patient

      return prisma.patient.create({
         data: {
            ...data,
            user: {
               connect: addedBy ? {
                  id: addedBy,
               } : undefined
            },
            patient: patientId ? {
               connect:{
                  id: patientId
               }
            }: undefined,
            addresses: addresses?.length
               ? {
                  create: addresses.map((address) => ({
                     house: address.house,
                     city: {
                        connect: {
                           id: +address.cityId
                        }
                     },
                     country: {
                        connect: {
                           iso2: address.countryIso2
                        }
                     },
                  })),
               } : undefined,
            nextOfKin: nextOfKin?.name && nextOfKin?.telephone && nextOfKin?.relationship
               ? {
                  create: {
                     name: nextOfKin.name,
                     relationship: nextOfKin.relationship,
                     telephone: nextOfKin.telephone,
                  },
               } : undefined,
            medicalRecord: medicalRecord ? {
               create: {
                  weight: medicalRecord.weight,
                  height: medicalRecord.height,
                  medicalAidNumber: medicalRecord.medicalAidNumber,
                  notes: medicalRecord.notes,
                  bloodPressure: medicalRecord.bloodPressure,
                  lastVisit: medicalRecord.lastVisit,
                  physician: {
                     connect: medicalRecord?.physicianId ? {
                        id: medicalRecord?.physicianId
                     } : undefined
                  }
               },
            } : undefined,
         }
      })
   }

   // Only the parts that are sent change. Addresses are replaced as a set.
   async updatePatient(id: number, patient: TUpdatePatient) {
      const {addresses, nextOfKin, medicalRecord, patientId, ...data} = patient;

      const record = medicalRecord && {
         weight: medicalRecord.weight,
         height: medicalRecord.height,
         medicalAidNumber: medicalRecord.medicalAidNumber,
         notes: medicalRecord.notes,
         bloodPressure: medicalRecord.bloodPressure,
         lastVisit: medicalRecord.lastVisit,
         physician: {connect: {id: medicalRecord.physicianId}},
      };

      return prisma.patient.update({
         where: {id},
         data: {
            ...data,
            patient: patientId ? {connect: {id: patientId}} : undefined,
            addresses: addresses && {
               deleteMany: {},
               create: addresses.map(({house, cityId, countryIso2}) => ({
                  house,
                  city: {connect: {id: cityId}},
                  country: {connect: {iso2: countryIso2}},
               })),
            },
            nextOfKin: nextOfKin && {upsert: {create: nextOfKin, update: nextOfKin}},
            medicalRecord: record && {upsert: {create: record, update: record}},
         },
         include: {
            medicalRecord: true,
            addresses: true,
            nextOfKin: true,
         },
      });
   }

   async createPatients(patients: IPatient[]) {
      return prisma.$transaction(
         patients.map((patient) => {
            const { addresses, nextOfKin, medicalRecord } = patient;

            return prisma.patient.create({
               data: {
                  name: patient.name,
                  dateOfBirth: new Date(patient.dateOfBirth),
                  gender: patient.gender,
                  maritalStatus: patient.maritalStatus,
                  prefix: patient.prefix || null,
                  primaryLanguage: patient.primaryLanguage || null,
                  religion: patient.religion || null,
                  suffix: patient.suffix || null,
                  mobile: patient.mobile || null,
                  email: patient.email || null,
                  healthTelephone: patient.healthTelephone || null,
                  addedBy: patient.addedBy,
                  patientId: patient.patientId || null,
                  addresses: addresses?.length
                     ? {
                        create: addresses.map((address) => ({
                           house: address.house,
                           city: {
                              connect: {
                                 id: +address.cityId,
                              },
                           },
                           country: {
                              connect: {
                                 iso2: address.countryIso2,
                              },
                           },
                        })),
                     }
                     : undefined,
                  nextOfKin: nextOfKin?.name && nextOfKin?.telephone && nextOfKin?.relationship
                     ? {
                        create: {
                           name: nextOfKin.name,
                           relationship: nextOfKin.relationship,
                           telephone: nextOfKin.telephone,
                        },
                     }
                     : undefined,
                  medicalRecord: medicalRecord
                     ? {
                        create: {
                           weight: medicalRecord.weight,
                           height: medicalRecord.height,
                           medicalAidNumber: medicalRecord.medicalAidNumber,
                           notes: medicalRecord.notes,
                           bloodPressure: medicalRecord.bloodPressure,
                           lastVisit: new Date(medicalRecord.lastVisit),
                           physician: {
                              connect: {
                                 id: medicalRecord.physicianId,
                              },
                           },
                        },
                     }
                     : undefined,
               },
            });
         })
      );
   }

}
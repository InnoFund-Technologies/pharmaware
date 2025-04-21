import {Prisma} from "@src/prisma/client";
import prisma from "@src/prisma";
import {IPatient} from "@src/types";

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
            relatives: true,
         }
      });
   }

   async getPatients(searchParams: Prisma.PatientAggregateArgs | undefined = {}) {
      // Default values for pagination
      const take = searchParams?.take ?? 10;
      const skip = searchParams?.skip ?? 0;

      // Fetch patients
      const patients = await prisma.patient.findMany({
         where: searchParams?.where,
         orderBy: searchParams?.orderBy,
         cursor: searchParams?.cursor,
         take,
         skip,
         include:{
            nextOfKin: true
         }
      });

      // Count total patients for pagination (exclude take/skip for total count)
      const total = await prisma.patient.count({
         where: searchParams?.where,
      });
      console.log(total)
      return {
         data: patients as IPatient[],
         pagination: take || skip
            ? {
               page: skip / take + 1,
               limit: take,
               total,
            }
            : undefined,
      };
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

      const {addresses, addedBy, nextOfKin, medicalRecord, relatives, patientId, ...data} = patient

      return prisma.patient.create({
         data: {
            ...data,
            user: {
               connect: addedBy ? {
                  id: addedBy,
               } : undefined
            },
            patient: patientId ? {
               connect: {
                  id: patientId
               }
            } : undefined,
            relatives: relatives ? {
               connect: relatives.map((id) => ({id}))
            } : undefined,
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

   async createPatients(patients: IPatient[]) {
      return prisma.$transaction(
         patients.map((patient) => {
            const {addresses, nextOfKin, medicalRecord} = patient;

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
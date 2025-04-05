import prisma from "@server/lib/prisma";
import {IPatient} from "@src/types";
import {TPatient} from "@features/patients/middleware/middleware";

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
   async createPatient(data: IPatient) {
      const {nextOfKin, ...patient} = data;
      return prisma.patient.create({
         data: {
            ...patient,
            nextOfKin: nextOfKin ? {
               create: {
                  name: nextOfKin.name,
                  telephone: nextOfKin.telephone,
               }
            } : undefined
         }
      });
   }

   // Create a new drug
   async createPatients(patients: TPatient[]) {
      const users = await prisma.user.findMany()
      const usersIds = users.map((user) => user.id)

      // Use a transaction to ensure all operations succeed or fail together
      return prisma.$transaction(
         patients.map(({nextOfKin, id: __, addedBy: _, addresses, medicalRecord, account, ...patient}) =>
            prisma.patient.create({
               data: {
                  ...patient,
                  user: {
                     connect: {
                        id: usersIds[Math.floor(Math.random() * usersIds.length)] || 0,
                     }
                  },
                  addresses: addresses?.length
                     ? {
                        create: addresses.map((address) => ({
                           house: address.house,
                           city: address.city,
                           state: address.state,
                        })),
                     }
                     : undefined,
                  nextOfKin: nextOfKin?.name && nextOfKin?.telephone
                     ? {
                        create: {
                           name: nextOfKin.name,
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
                           lastVisit: medicalRecord.lastVisit,
                           physician: {
                              connect: {
                                 id: medicalRecord?.physicianId || 0,
                              }
                           }
                        },
                     }
                     : undefined,
                  account: account
                     ? {
                        create: {
                           balance: account.balance,
                           status: account.status,
                        },
                     }
                     : undefined,
               },
               include: {
                  addresses: true,
                  nextOfKin: true,
                  medicalRecord: true,
                  account: true,
               },
            })
         )
      );
   }

}
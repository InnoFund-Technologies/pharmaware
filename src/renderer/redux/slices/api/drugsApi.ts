import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import {IDrug} from "@src/types";
import api from "@lib/api";

// Define your API
export const drugApi = createApi({
   reducerPath: 'drugApi',
   baseQuery: fetchBaseQuery({
      baseUrl: 'drugs',
      fetchFn: api.fetchFn,
   }),
   tagTypes: ['Drug'], // For cache invalidation
   endpoints: (builder) => ({
      // Get all drugs
      getDrugs: builder.query<IDrug[], void>({
         query: () => 'drugs',
         providesTags: ['Drug']
      }),

      // Get a single drug
      getDrugById: builder.query<IDrug, string>({
         query: (id) => `drugs/${id}`,
         providesTags: (result, error, id) => [{type: 'Drug', id}]
      }),

      // Create a new drug
      createDrug: builder.mutation<IDrug, Partial<IDrug>>({
         query: (drug) => ({
            url: 'drugs',
            method: 'POST',
            body: drug,
         }),
         // Invalidate the Drug cache so that the list refreshes
         invalidatesTags: ['Drug']
      }),

      // Update a drug
      updateDrug: builder.mutation<IDrug, Partial<IDrug>>({
         query: (drug) => ({
            url: `drugs/${drug.id}`,
            method: 'PATCH',
            body: drug,
         }),
         invalidatesTags: (result, error, drug) => [{type: 'Drug', id: drug.id}]
      }),

      // Delete a drug
      deleteDrug: builder.mutation<void, string>({
         query: (id) => ({
            url: `drugs/${id}`,
            method: 'DELETE',
         }),
         invalidatesTags: ['Drug']
      }),
   }),
});

// Export hooks for usage in components
export const {
   useGetDrugsQuery,
   useGetDrugByIdQuery,
   useCreateDrugMutation,
   useUpdateDrugMutation,
   useDeleteDrugMutation
} = drugApi;
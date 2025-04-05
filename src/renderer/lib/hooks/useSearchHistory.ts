import {useEffect, useState} from "react";

export type SearchType = 'drugs' | 'patients' | 'pages'

const MAX_HISTORY_ITEMS = 5;

export const useSearchHistory = () => {
      const [searchHistory, setSearchHistory] = useState<Record<SearchType, {
         id: number,
         timestamp: string;
         term: string
      }[]>>({
         drugs: [],
         patients: [],
         pages: [],
      });

      useEffect(() => {
         const savedDrugHistory = localStorage.getItem("searchHistory_drugs");
         const savedPatientHistory = localStorage.getItem("searchHistory_patients");
         const savedPageHistory = localStorage.getItem("searchHistory_pages");

         const newHistory: Record<SearchType, { id: number, timestamp: string; term: string }[]> = {
            drugs: savedDrugHistory ? JSON.parse(savedDrugHistory) : [],
            patients: savedPatientHistory ? JSON.parse(savedPatientHistory) : [],
            pages: savedPageHistory ? JSON.parse(savedPageHistory) : [],
         };

         setSearchHistory(newHistory);
      }, []);

      const addToHistory = (query: string, type: SearchType) => {
         if (!query.trim() || query.length < 3) return;

         const now = new Date();
         const timestamp =
            now.getHours() > 12
               ? `${now.getHours() - 12}:${now.getMinutes().toString().padStart(2, "0")} PM`
               : `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")} AM`;

         const newItem = {id: Date.now(), term: query, timestamp};
         const newHistory = {...searchHistory};
         newHistory[type] = [newItem, ...newHistory[type].filter((item) => item.term !== query)].slice(
            0,
            MAX_HISTORY_ITEMS
         );

         setSearchHistory(newHistory);
         localStorage.setItem(`searchHistory_${type}`, JSON.stringify(newHistory[type]));
      };

      const clearHistoryItem = (type: SearchType, id: number) => {
         const newHistory = {...searchHistory};
         newHistory[type] = newHistory[type].filter((item) => item.id !== id);

         setSearchHistory(newHistory);
         localStorage.setItem(`searchHistory_${type}`, JSON.stringify(newHistory[type]));
      };

      const clearAllHistory = (type: SearchType) => {
         const newHistory = {...searchHistory};
         newHistory[type] = [];

         setSearchHistory(newHistory);
         localStorage.removeItem(`searchHistory_${type}`);
      };

      return {searchHistory, addToHistory, clearHistoryItem, clearAllHistory};

}
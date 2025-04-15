import { useEffect, useState } from "react";

const MAX_HISTORY_ITEMS = 5;

/**
 * A custom hook for managing search history for any category
 * @param categories - Array of category names to track
 * @param maxItems - Maximum number of history items to store per category (optional, default: 5)
 */
export const useSearchHistory = <T extends string>(
   categories: T[],
   maxItems: number = MAX_HISTORY_ITEMS
) => {
   type HistoryItem = {
      id: number;
      timestamp: string;
      term: string;
   };

   // Create initial state with all provided categories
   const getInitialState = (): Record<T, HistoryItem[]> => {
      const initialState = {} as Record<T, HistoryItem[]>;

      categories.forEach(category => {
         const savedHistory = localStorage.getItem(`searchHistory_${category}`);
         initialState[category] = savedHistory ? JSON.parse(savedHistory) : [];
      });

      return initialState;
   };

   const [searchHistory, setSearchHistory] = useState<Record<T, HistoryItem[]>>(getInitialState);

   // Load history from localStorage on mount
   useEffect(() => {
      setSearchHistory(getInitialState());
   }, []);

   /**
    * Add a search query to history
    * @param query - The search term to add
    * @param category - The category to add the search term to
    */
   const addToHistory = (query: string, category: T) => {
      if (!query.trim() || query.length < 3) return;

      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const period = hours >= 12 ? "PM" : "AM";
      const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;

      const timestamp = `${displayHours}:${minutes} ${period}`;

      const newItem: HistoryItem = { id: Date.now(), term: query, timestamp };
      const newHistory = { ...searchHistory };

      // Add new item and remove duplicates, then limit to maxItems
      newHistory[category] = [
         newItem,
         ...newHistory[category].filter((item) => item.term !== query)
      ].slice(0, maxItems);

      setSearchHistory(newHistory);
      localStorage.setItem(`searchHistory_${category}`, JSON.stringify(newHistory[category]));
   };

   /**
    * Remove a specific item from history
    * @param category - The category to remove from
    * @param id - The ID of the item to remove
    */
   const clearHistoryItem = (category: T, id: number) => {
      const newHistory = { ...searchHistory };
      newHistory[category] = newHistory[category].filter((item) => item.id !== id);

      setSearchHistory(newHistory);
      localStorage.setItem(`searchHistory_${category}`, JSON.stringify(newHistory[category]));
   };

   /**
    * Clear all history for a specific category
    * @param category - The category to clear
    */
   const clearAllHistory = (category: T) => {
      const newHistory = { ...searchHistory };
      newHistory[category] = [];

      setSearchHistory(newHistory);
      localStorage.removeItem(`searchHistory_${category}`);
   };

   return { searchHistory, addToHistory, clearHistoryItem, clearAllHistory };
};
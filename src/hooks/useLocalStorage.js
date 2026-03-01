/**
 * useLocalStorage Hook
 * 
 * Custom hook for persisting state to localStorage.
 * Automatically syncs state with localStorage and retrieves on initial load.
 * 
 * @param {string} key - The localStorage key to store data under
 * @param {any} initialValue - Default value if no data exists in localStorage
 * @returns {[any, function]} - [storedValue, setValue] tuple
 */
import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // Initialize state with value from localStorage or initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Parse stored JSON or return initialValue if nothing stored
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Effect to update localStorage whenever storedValue changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error saving to localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

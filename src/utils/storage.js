import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = {
  ISBN_DATA: 'isbn_data_list',
  ENTRIES_DATA: 'entries_data_list',
};

export const storageService = {
  // ISBN Data
  saveISBN: async (data) => {
    try {
      const existing = await storageService.getAllISBN();
      const updated = [...existing, { id: Date.now(), ...data }];
      await AsyncStorage.setItem(STORAGE_KEY.ISBN_DATA, JSON.stringify(updated));
      return true;
    } catch (error) {
      console.error('Error saving ISBN:', error);
      return false;
    }
  },

  getAllISBN: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY.ISBN_DATA);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting ISBNs:', error);
      return [];
    }
  },

  deleteISBN: async (id) => {
    try {
      const existing = await storageService.getAllISBN();
      const filtered = existing.filter(item => item.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY.ISBN_DATA, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting ISBN:', error);
      return false;
    }
  },

  // Entries Data
  saveEntry: async (data) => {
    try {
      const existing = await storageService.getAllEntries();
      const updated = [...existing, { id: Date.now(), ...data }];
      await AsyncStorage.setItem(STORAGE_KEY.ENTRIES_DATA, JSON.stringify(updated));
      return true;
    } catch (error) {
      console.error('Error saving entry:', error);
      return false;
    }
  },

  getAllEntries: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY.ENTRIES_DATA);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting entries:', error);
      return [];
    }
  },

  deleteEntry: async (id) => {
    try {
      const existing = await storageService.getAllEntries();
      const filtered = existing.filter(item => item.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY.ENTRIES_DATA, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting entry:', error);
      return false;
    }
  },

  clearAll: async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEY.ISBN_DATA,
        STORAGE_KEY.ENTRIES_DATA,
      ]);
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  },
};

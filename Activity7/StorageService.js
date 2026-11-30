
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@persistent_notes';

// READ: Retrieve saved notes
export const getNotes = async () => {
  try {
    const storedNotes = await AsyncStorage.getItem(STORAGE_KEY);

    if (storedNotes !== null) {
      return JSON.parse(storedNotes);
    }

    return [];
  } catch (error) {
    console.log('Error loading notes:', error);
    return [];
  }
};

// SAVE: Store notes on the device
export const saveNotes = async (notes) => {
  try {
    const jsonValue = JSON.stringify(notes);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.log('Error saving notes:', error);
    throw error;
  }
};

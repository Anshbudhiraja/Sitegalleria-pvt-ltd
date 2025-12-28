import AsyncStorage from '@react-native-async-storage/async-storage';
export const saveStudent = async (data,key) => {
  try {
    await AsyncStorage.setItem(key,JSON.stringify(data));
    return {valid:true,message:"Saved successfully"}
  } catch (error) {
    return {valid:false,error}
  }
};
export const getStudents = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value === null) {
      return { valid: true, data: [] };
    }
    const parsed = JSON.parse(value);
    return { valid: true, data: parsed };
  } catch (error) {
    return { valid: false, error };
  }
};
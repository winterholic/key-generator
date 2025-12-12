export const isValidBase64 = (str: string): boolean => {
  try {
    return btoa(atob(str)) === str;
  } catch (err) {
    return false;
  }
};

export const validateKeyLength = (length: number): boolean => {
  return length >= 8 && length <= 256;
};

export const validateCount = (count: number): boolean => {
  return count >= 1 && count <= 20;
};

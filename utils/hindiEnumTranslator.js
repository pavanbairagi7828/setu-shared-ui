/**
 * Hindi Enum Translator
 * 
 * Helper function to map Hindi translation values from the user interface
 * into standardized English enums expected by the NestJS/Mongoose schemas.
 */

const ENUM_MAPPINGS = {
  farmSizeUnit: {
    'एकड़': 'Acre',
    'acre': 'Acre',
    'Acre': 'Acre',
    'हेक्टेयर': 'Hectare',
    'hectare': 'Hectare',
    'Hectare': 'Hectare',
    'बीघा': 'Bigha',
    'bigha': 'Bigha',
    'Bigha': 'Bigha'
  },
  gender: {
    'पुरुष': 'Male',
    'male': 'Male',
    'Male': 'Male',
    'महिला': 'Female',
    'female': 'Female',
    'Female': 'Female',
    'अन्य': 'Other',
    'other': 'Other',
    'Other': 'Other'
  },
  typeOfFarmer: {
    'सीमांत (Marginal)': 'Marginal',
    'लघु (Small)': 'Small',
    'मध्यम (Medium)': 'Medium',
    'बड़ा (Large)': 'Large'
  },
  familyType: {
    'संयुक्त (Joint)': 'Joint',
    'एकल (Nuclear)': 'Nuclear'
  }
};

/**
 * Translates a Hindi/translated enum value into standard English database value.
 * If value is not matched, returns the original value.
 * 
 * @param {string} value - The UI display value (e.g. 'एकड़')
 * @param {string} enumType - The key representing the schema path (e.g. 'farmSizeUnit')
 * @returns {string} Standard enum value (e.g. 'Acre')
 */
export function translateHindiEnum(value, enumType) {
  if (!value) return value;
  const normalizedValue = value.toString().trim();
  
  if (ENUM_MAPPINGS[enumType] && ENUM_MAPPINGS[enumType][normalizedValue]) {
    return ENUM_MAPPINGS[enumType][normalizedValue];
  }
  
  return normalizedValue;
}

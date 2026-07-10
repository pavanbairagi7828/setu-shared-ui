/**
 * Farm Data Utilities — Shared between AI Agent and SETU App
 * 
 * Common functions for manipulating farmer survey data:
 * - updateFormField: Deep nested object update
 * - sanitizePayloadForDB: Clean data before MongoDB save
 * - validateFarmerData: Check required fields
 */

/**
 * Deep update a nested form field by path.
 * Example: updateFormField(data, ['farmerDetail', 'farmerName'], 'रमेश')
 * 
 * @param {object} formData - Current form state
 * @param {string[]} path - Array of keys to navigate (e.g. ['farmerDetail', 'phoneNumber'])
 * @param {any} value - New value to set
 * @returns {object} New form data object (immutable update)
 */
export function updateFormField(formData, path, value) {
  const updated = JSON.parse(JSON.stringify(formData));
  let current = updated;
  for (let i = 0; i < path.length - 1; i++) {
    const key = path[i];
    if (current[key] === undefined || current[key] === null) {
      current[key] = typeof path[i + 1] === 'number' ? [] : {};
    }
    current = current[key];
  }
  current[path[path.length - 1]] = value;
  return updated;
}

/**
 * Sanitize farmer payload before sending to NestJS/MongoDB.
 * - Removes empty userId (prevents BSONError)
 * - Translates Hindi enums to English
 * - Converts array fields to strings where needed
 * 
 * @param {object} formData - Raw form data from AI extraction
 * @returns {object} Cleaned data ready for POST /farmer/save-all
 */
export function sanitizePayloadForDB(formData) {
  const { translateHindiEnum } = require('./hindiEnumTranslator');
  const cleaned = JSON.parse(JSON.stringify(formData));

  // Clean farmerDetail
  if (cleaned.farmerDetail) {
    // Remove empty userId to prevent BSONError
    if (!cleaned.farmerDetail.userId || cleaned.farmerDetail.userId === '') {
      delete cleaned.farmerDetail.userId;
    }

    // Translate Hindi enums
    if (cleaned.farmerDetail.farmSizeUnit) {
      cleaned.farmerDetail.farmSizeUnit = translateHindiEnum(
        cleaned.farmerDetail.farmSizeUnit, 'farmSizeUnit'
      );
    }
    if (cleaned.farmerDetail.gender) {
      cleaned.farmerDetail.gender = translateHindiEnum(
        cleaned.farmerDetail.gender, 'gender'
      );
    }
    if (cleaned.farmerDetail.typeOfFarmer === '') {
      delete cleaned.farmerDetail.typeOfFarmer;
    }
    if (cleaned.farmerDetail.familyType === '') {
      delete cleaned.farmerDetail.familyType;
    }

    // Ensure isFormValid
    cleaned.farmerDetail.isFormValid = true;
  }

  // Clean farmerFarmDetails
  if (cleaned.farmerFarmDetails && Array.isArray(cleaned.farmerFarmDetails)) {
    cleaned.farmerFarmDetails.forEach(farm => {
      // Clean land details
      if (farm.farmerLandDetails && Array.isArray(farm.farmerLandDetails)) {
        farm.farmerLandDetails.forEach(land => {
          if (land.farmSizeUnit) {
            land.farmSizeUnit = translateHindiEnum(land.farmSizeUnit, 'farmSizeUnit');
          }
          // Convert typeOfFarming array to string
          if (Array.isArray(land.typeOfFarming)) {
            land.typeOfFarming = land.typeOfFarming.join(', ');
          }
        });
      }
    });
  }

  return cleaned;
}

/**
 * Validate farmer data has minimum required fields.
 * 
 * @param {object} formData - Farmer form data
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateFarmerData(formData) {
  const errors = [];

  if (!formData?.farmerDetail?.farmerName) {
    errors.push('किसान का नाम (Farmer Name) जरूरी है');
  }
  if (!formData?.farmerDetail?.phoneNumber) {
    errors.push('फ़ोन नंबर (Phone Number) जरूरी है');
  }

  // Validate phone number is 10 digits
  const phone = formData?.farmerDetail?.phoneNumber;
  if (phone) {
    const phoneStr = phone.toString().replace(/\D/g, '');
    if (phoneStr.length !== 10) {
      errors.push('फ़ोन नंबर 10 अंकों का होना चाहिए');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Farm Schema Defaults
 * 
 * Defines the standard JSON schema layout for farmer details
 * and interviews, shared across Python AI Backend extraction,
 * mobile local storage initialization, and frontend display templates.
 */

export const DEFAULT_FARMER_SCHEMA = {
  farmerDetail: {
    farmerName: "",
    phoneNumber: null,
    gender: "",
    aadharNumber: "",
    state: "",
    district: "",
    tehsil: "",
    village: "",
    totalFarmSize: null,
    farmSizeUnit: "",
    noOfFarms: null,
    familyType: "",
    totalFamilyMembers: null,
    familyMembersInFarming: null,
    familyCaretaker: [],
    typeOfFarmer: "",
    yearsOfExperience: null,
    isFormValid: true
  },
  farmerAdditionalInfo: {
    farmerGovtBenefitsAndLosses: [
      {
        govtSchemeAvailed: false,
        govtSchemeName: "",
        schemeSubsidyAmount: null,
        schemeProblemsFaced: "",
        shcemeBenefitDescription: "",
        isFormValid: true
      }
    ],
    farmerOtherIncomeResources: [
      {
        otherSourceOfIncome: "",
        otherMonthlyIncome: null,
        otherIncomeOwnedBy: "",
        otherIncomeDescription: "",
        isFormValid: true
      }
    ],
    farmerStorage: [
      {
        coldStorageUsed: false,
        storageCapacity: null,
        storageCapacityUnit: "",
        storageFacilityType: "",
        storageFacilityName: "",
        storageLocation: "",
        storageMonthlyEarning: null,
        govtStorageAccess: false,
        storageGivenOnRent: false,
        isFormValid: true
      }
    ],
    farmerTechnologyAccess: [
      {
        smartphoneOwnership: false,
        smartphoneOwnedBy: "",
        softwareAppsUsed: false,
        appName: [],
        socialMediaUsed: [],
        toolServiceUsed: [],
        technologySource: "",
        technologyPurpose: "",
        technologyGovtSubsidy: false,
        isFormValid: true
      }
    ],
    farmerUpdateInformationSources: [
      {
        sourceOfInfo: "",
        sourceName: "",
        infoFrequency: "",
        infoUsedFor: [],
        isFormValid: true
      }
    ],
    challengesAndRisks: [],
    isFormValid: true
  },
  farmerEquipment: [
    {
      equipmentName: "",
      equipmentType: "",
      equipmentQuantity: null,
      equipmentOwnRented: true,
      equipmentOwnerName: "",
      equipmentBrandName: "",
      equipmentWorkingCondition: "",
      equipmentInsuranceAvailable: false,
      equipmentInsuranceCompanyName: "",
      equipmentAge: null,
      equipmentAgeUnit: "",
      isFormValid: true
    }
  ],
  farmerFarmDetails: [
    {
      farmProfile: {
        farmingType: [],
        farmingApproach: [],
        croppingPattern: "",
        irrigationMethod: [],
        haveKcc: false,
        loanApproved: false,
        labourAvailability: "",
        labourPayment: "",
        primaryMarket: [],
        harvestingMethod: [],
        isFormValid: true
      },
      farmerLandDetails: [
        {
          partNo: "P1",
          khasraSurveyNumber: "",
          farmSizeUnit: "",
          farmSize: null,
          irrigatedArea: null,
          nonIrrigatedArea: null,
          soilType: [],
          topography: "",
          cropSuitability: [],
          ownRented: true,
          availableOnRent: false,
          landType: "",
          isFormValid: true
        }
      ],
      farmerWaterManagement: [
        {
          waterSources: [],
          waterSourceAvailability: [],
          waterRetentionCapacity: "",
          waterDrainageQuality: "",
          waterSourceUsedFor: [],
          waterSourceStorageMethod: "",
          waterSourceLinkToLand: "P1",
          is_active: true,
          isFormValid: true
        }
      ],
      farmerCropDetail: [
        {
          cropName: "",
          cropVariety: "",
          cropSeason: "",
          cultivationArea: null,
          cultivationAreaUnit: "",
          seedName: "",
          seedSource: [],
          seedingRate: null,
          seedingRateUnit: "",
          manureUsed: [],
          fertilizersUsed: [],
          pesticidesUsed: [],
          basicRequirements: "",
          cropLinkToLand: "P1",
          isFormValid: true
        }
      ],
      farmerFertilizer: [],
      farmerPesticide: [],
      farmerCropSellingDetails: [
        {
          sellingCropName: "",
          sellingCropQuantity: null,
          sellingCropQuantityUnit: "",
          sellingCropMarketRate: null,
          sellingMethod: "",
          soldTo: "",
          directMethod: false,
          isFormValid: true
        }
      ]
    }
  ],
  farmerLivestock: []
};

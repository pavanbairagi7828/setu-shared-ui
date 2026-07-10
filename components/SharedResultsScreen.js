import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import LabeledInput from './LabeledInput';
import { updateFormField as sharedUpdateFormField } from '../utils/farmDataUtils';

const COLORS = {
  primary: '#16a34a',
  primaryLight: '#22c55e',
  primaryDark: '#15803d',
  secondary: '#0284c7',
  accent: '#0ea5e9', // Light Blue
  background: '#f0fdf4',
  surface: '#ffffff',
  error: '#dc2626',
  success: '#16a34a',
  textPrimary: '#1f2937',
  textSecondary: '#4b5563',
  border: '#e5e7eb',
  cardShadow: '#000',
};

const TYPOGRAPHY = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
};

export default function SharedResultsScreen({
  routeParams,
  onSaveToDb,
  onStartOver,
  isSaving = false,
  isSaved = false,
  AudioPlayerComponent,
  extraButtons = null,
}) {
  const { transcript, gemini_result, audioUri } = routeParams || {};

  const [activeTab, setActiveTab] = useState('edit'); 
  const [activeFormTab, setActiveFormTab] = useState('farmer'); 
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState(
    typeof gemini_result === 'object' && gemini_result !== null
      ? gemini_result
      : {}
  );

  const jsonDisplay = JSON.stringify(formData, null, 2);

  const updateFormField = (path, value) => {
    setFormData(prev => sharedUpdateFormField(prev, path, value));
  };

  const handleSaveWrapper = async () => {
    if (onSaveToDb) {
      setIsEditing(false);
      await onSaveToDb(formData);
    }
  };

  const renderFormTab = () => {
    switch(activeFormTab) {
      case 'farmer':
        return (
          <View>
            <Text style={styles.sectionTitle}>👤 किसान का विवरण (Farmer Details)</Text>
            
            <LabeledInput 
              label="किसान का नाम (Farmer Name)"
              value={formData?.farmerDetail?.farmerName || ''} 
              onChangeText={(text) => updateFormField(['farmerDetail', 'farmerName'], text)}
              editable={isEditing} 
            />
            
            <LabeledInput 
              label="फ़ोन नंबर (Phone Number)"
              value={formData?.farmerDetail?.phoneNumber?.toString() || ''} 
              onChangeText={(text) => updateFormField(['farmerDetail', 'phoneNumber'], text)}
              editable={isEditing} 
              keyboardType="numeric"
            />
            
            <LabeledInput 
              label="लिंग (Gender)"
              value={formData?.farmerDetail?.gender || ''} 
              onChangeText={(text) => updateFormField(['farmerDetail', 'gender'], text)}
              editable={isEditing} 
            />

            <LabeledInput 
              label="आधार नंबर (Aadhar Number)"
              value={formData?.farmerDetail?.aadharNumber || ''} 
              onChangeText={(text) => updateFormField(['farmerDetail', 'aadharNumber'], text)}
              editable={isEditing} 
              keyboardType="numeric"
            />
            
            <LabeledInput 
              label="राज्य (State)"
              value={formData?.farmerDetail?.state || ''} 
              onChangeText={(text) => updateFormField(['farmerDetail', 'state'], text)}
              editable={isEditing} 
            />
          </View>
        );
      case 'farm':
        const farmDetails = formData?.farmerFarmDetails?.[0]?.farmerLandDetails?.[0] || {};
        const farmProfile = formData?.farmerFarmDetails?.[0]?.farmProfile || {};
        return (
          <View>
            <Text style={styles.sectionTitle}>🌾 खेत की जानकारी (Farm Info)</Text>
            
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <View style={{ flex: 2 }}>
                <LabeledInput 
                  label="जमीन का आकार (Farm Size)"
                  value={farmDetails.farmSize?.toString() || ''} 
                  onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmerLandDetails', 0, 'farmSize'], text)}
                  editable={isEditing} 
                  keyboardType="numeric"
                />
              </View>
              <View style={{ flex: 1 }}>
                <LabeledInput 
                  label="इकाई (Unit)"
                  value={farmDetails.farmSizeUnit || ''} 
                  onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmerLandDetails', 0, 'farmSizeUnit'], text)}
                  editable={isEditing} 
                />
              </View>
            </View>
            
            <LabeledInput 
              label="फसल का तरीका (Cropping Pattern)"
              value={farmProfile.croppingPattern || ''} 
              onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmProfile', 'croppingPattern'], text)}
              editable={isEditing} 
            />
            
            <LabeledInput 
              label="मिट्टी का प्रकार (Soil Type - comma separated)"
              value={(farmDetails.soilType || []).join(', ')} 
              onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmerLandDetails', 0, 'soilType'], text.split(',').map((s) => s.trim()))}
              editable={isEditing} 
            />
          </View>
        );
      case 'water':
        const waterDetails = formData?.farmerFarmDetails?.[0]?.farmerWaterManagement?.[0] || {};
        return (
          <View>
            <Text style={styles.sectionTitle}>💧 जल प्रबंधन (Water Management)</Text>
            
            <LabeledInput 
              label="सिंचाई के स्रोत (Water Sources - comma separated)"
              value={(waterDetails.waterSources || []).join(', ')} 
              onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmerWaterManagement', 0, 'waterSources'], text.split(',').map((s) => s.trim()))}
              editable={isEditing} 
            />
            
            <LabeledInput 
              label="पानी की उपलब्धता (Availability - comma separated)"
              value={(waterDetails.waterSourceAvailability || []).join(', ')} 
              onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmerWaterManagement', 0, 'waterSourceAvailability'], text.split(',').map((s) => s.trim()))}
              editable={isEditing} 
            />
            
            <LabeledInput 
              label="जल निकासी (Drainage)"
              value={waterDetails.waterDrainageQuality || ''} 
              onChangeText={(text) => updateFormField(['farmerFarmDetails', 0, 'farmerWaterManagement', 0, 'waterDrainageQuality'], text)}
              editable={isEditing} 
            />
          </View>
        );
      case 'inputs':
        const equipments = formData?.farmerEquipment || [];
        return (
          <View>
            <Text style={styles.sectionTitle}>🚜 उपकरण (Equipments)</Text>
            {equipments.map((eq, i) => (
              <View key={i} style={{marginBottom: 15, padding: 10, backgroundColor: '#F3F4F6', borderRadius: 8}}>
                <LabeledInput 
                  label="उपकरण का नाम (Equipment Name)"
                  value={eq.equipmentName || ''} 
                  onChangeText={(text) => updateFormField(['farmerEquipment', i, 'equipmentName'], text)}
                  editable={isEditing} 
                />
                <LabeledInput 
                  label="ब्रांड (Brand)"
                  value={eq.equipmentBrandName || ''} 
                  onChangeText={(text) => updateFormField(['farmerEquipment', i, 'equipmentBrandName'], text)}
                  editable={isEditing} 
                />
              </View>
            ))}
            {equipments.length === 0 && <Text style={styles.textContent}>कोई उपकरण नहीं मिला (No equipments found)</Text>}
          </View>
        );
      case 'livestock':
        const livestock = formData?.farmerLivestock || [];
        return (
          <View>
            <Text style={styles.sectionTitle}>🐄 पशुधन (Livestock)</Text>
            {livestock.map((ls, i) => (
              <View key={i} style={{marginBottom: 15, padding: 10, backgroundColor: '#F3F4F6', borderRadius: 8}}>
                <LabeledInput 
                  label="पशु का प्रकार (Animal Type)"
                  value={ls.animalType || ''} 
                  onChangeText={(text) => updateFormField(['farmerLivestock', i, 'animalType'], text)}
                  editable={isEditing} 
                />
                <LabeledInput 
                  label="संख्या (Quantity)"
                  value={ls.animalQuantity?.toString() || ''} 
                  onChangeText={(text) => updateFormField(['farmerLivestock', i, 'animalQuantity'], text)}
                  editable={isEditing} 
                  keyboardType="numeric"
                />
              </View>
            ))}
            {livestock.length === 0 && <Text style={styles.textContent}>कोई पशुधन नहीं मिला (No livestock found)</Text>}
          </View>
        );
      case 'additional':
        const additional = formData?.farmerAdditionalInfo || {};
        return (
          <View>
            <Text style={styles.sectionTitle}>🔍 अन्य जानकारी (Additional Info)</Text>
            <Text style={styles.label}>चुनौतियाँ और जोखिम (Challenges & Risks)</Text>
            {(additional.challengesAndRisks || []).map((risk, i) => (
              <View key={i} style={{marginBottom: 10}}>
                <LabeledInput 
                  label={`जोखिम ${i + 1} (Issue Name)`}
                  value={risk.issueName || ''} 
                  onChangeText={(text) => updateFormField(['farmerAdditionalInfo', 'challengesAndRisks', i, 'issueName'], text)}
                  editable={isEditing} 
                />
                <Text style={styles.textContent}>{risk.description}</Text>
              </View>
            ))}
            {!(additional.challengesAndRisks?.length) && <Text style={styles.textContent}>कोई अन्य जानकारी नहीं (No additional info)</Text>}
          </View>
        );
      default:
        return (
          <View>
            <Text style={styles.sectionTitle}>More categories coming soon...</Text>
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Info Box */}
      <View style={styles.successBanner}>
        <Text style={styles.successIcon}>✅</Text>
        <Text style={styles.successTitle}>Processing Complete!</Text>
        <Text style={styles.successSubtitle}>Your farmer interview has been fully processed.</Text>
      </View>

      {/* Main Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tab, activeTab === 'edit' && styles.activeTab]} onPress={() => setActiveTab('edit')}>
          <Text style={[styles.tabText, activeTab === 'edit' && styles.activeTabText]}>📝 Edit Survey</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'json' && styles.activeTab]} onPress={() => setActiveTab('json')}>
          <Text style={[styles.tabText, activeTab === 'json' && styles.activeTabText]}>📊 JSON</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'transcript' && styles.activeTab]} onPress={() => setActiveTab('transcript')}>
          <Text style={[styles.tabText, activeTab === 'transcript' && styles.activeTabText]}>📄 Transcript</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'audio' && styles.activeTab]} onPress={() => setActiveTab('audio')}>
          <Text style={[styles.tabText, activeTab === 'audio' && styles.activeTabText]}>🎵 Audio</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent}>
        
        {activeTab === 'edit' && (
          <View style={styles.card}>
            {/* Form Sub-tabs */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.formTabsScroll}>
              {['farmer', 'farm', 'water', 'inputs', 'livestock', 'additional'].map((tab) => (
                <TouchableOpacity key={tab} style={[styles.formTab, activeFormTab === tab && styles.activeFormTab]} onPress={() => setActiveFormTab(tab)}>
                  <Text style={[styles.formTabText, activeFormTab === tab && styles.activeFormTabText]}>
                    {tab === 'farmer' ? '👤 किसान' : tab === 'farm' ? '🌾 खेत' : tab === 'water' ? '💧 जल' : tab === 'inputs' ? '🚜 उपकरण' : tab === 'livestock' ? '🐄 पशुधन' : '🔍 अन्य'}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.formContainer}>
              {renderFormTab()}
            </View>

            <TouchableOpacity 
              style={[styles.editSaveBtn, isEditing ? styles.saveBtn : styles.editBtn]} 
              onPress={() => setIsEditing(!isEditing)}
            >
              <Text style={styles.editSaveText}>
                {isEditing ? '🔒 Stop Editing' : '📝 Edit Survey'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === 'json' && (
          <View style={styles.card}>
            <TouchableOpacity style={styles.downloadBtn}>
              <Text style={styles.downloadBtnText}>📥 Download JSON</Text>
            </TouchableOpacity>
            <ScrollView horizontal style={styles.codeScroll}>
              <Text style={styles.codeContent}>{jsonDisplay}</Text>
            </ScrollView>
          </View>
        )}

        {activeTab === 'transcript' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Audio Transcript</Text>
            <Text style={styles.textContent}>{transcript || 'No transcript available.'}</Text>
          </View>
        )}

        {activeTab === 'audio' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your Recordings</Text>
            {audioUri ? (
              AudioPlayerComponent ? (
                <AudioPlayerComponent uri={audioUri} />
              ) : (
                <View style={styles.playerWidget}>
                  <Text style={styles.textContent}>🎵 Recording captured successfully.</Text>
                  <Text style={[styles.textContent, {fontSize: 12, marginTop: 8, color: COLORS.textSecondary}]}>Audio playback will be available in the next update.</Text>
                </View>
              )
            ) : (
              <Text style={styles.textContent}>No audio file available for playback.</Text>
            )}
          </View>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        {extraButtons && extraButtons(formData)}

        <TouchableOpacity
          style={[
            styles.saveDbButton,
            isSaved && styles.saveDbButtonDone,
            isSaving && styles.saveDbButtonDisabled,
          ]}
          onPress={handleSaveWrapper}
          disabled={isSaving || isSaved}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>
              {isSaved ? '✅ DB में Save हो गया!' : '💾 Database में Save करें'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.startOverButton}
          onPress={onStartOver}
        >
          <Text style={styles.startOverText}>+ नया Interview शुरू करें</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  successBanner: { backgroundColor: '#D1FAE5', margin: 15, padding: 15, borderRadius: 10, alignItems: 'center', borderColor: COLORS.primaryLight, borderWidth: 1 },
  successIcon: { fontSize: 24, marginBottom: 5 },
  successTitle: { fontFamily: TYPOGRAPHY.bold, fontSize: 18, color: COLORS.primaryDark },
  successSubtitle: { fontFamily: TYPOGRAPHY.medium, fontSize: 14, color: COLORS.primary },
  tabContainer: { flexDirection: 'row', backgroundColor: COLORS.surface, borderBottomWidth: 1, borderColor: COLORS.border },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  activeTab: { borderBottomWidth: 3, borderColor: COLORS.primary },
  tabText: { fontFamily: TYPOGRAPHY.bold, fontSize: 14, color: COLORS.textSecondary },
  activeTabText: { color: COLORS.primary },
  scrollContent: { padding: 15, flexGrow: 1 },
  card: { backgroundColor: COLORS.surface, padding: 15, borderRadius: 12, shadowColor: COLORS.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, elevation: 2, marginBottom: 20 },
  formTabsScroll: { flexDirection: 'row', borderBottomWidth: 1, borderColor: COLORS.border, marginBottom: 15 },
  formTab: { paddingHorizontal: 15, paddingVertical: 10 },
  activeFormTab: { borderBottomWidth: 2, borderColor: COLORS.primaryLight },
  formTabText: { fontFamily: TYPOGRAPHY.medium, fontSize: 14, color: COLORS.textSecondary },
  activeFormTabText: { color: COLORS.primaryLight, fontFamily: TYPOGRAPHY.bold },
  formContainer: { paddingBottom: 20 },
  sectionTitle: { fontFamily: TYPOGRAPHY.bold, fontSize: 18, color: COLORS.textPrimary, marginBottom: 15 },
  label: { fontFamily: TYPOGRAPHY.medium, fontSize: 14, color: COLORS.textSecondary, marginBottom: 5, marginTop: 10 },
  input: { fontFamily: TYPOGRAPHY.regular, borderWidth: 1, borderColor: COLORS.border, borderRadius: 6, padding: 10, fontSize: 16, color: COLORS.textPrimary },
  cardTitle: { fontFamily: TYPOGRAPHY.bold, fontSize: 18, color: COLORS.textPrimary, marginBottom: 15 },
  textContent: { fontFamily: TYPOGRAPHY.regular, fontSize: 16, color: COLORS.textSecondary, lineHeight: 24 },
  codeScroll: { backgroundColor: COLORS.background, borderRadius: 8, padding: 10, marginTop: 10 },
  codeContent: { fontFamily: 'monospace', fontSize: 13, color: COLORS.textPrimary },
  downloadBtn: { backgroundColor: COLORS.accent, padding: 10, borderRadius: 6, alignItems: 'center', alignSelf: 'flex-start' },
  downloadBtnText: { fontFamily: TYPOGRAPHY.bold, color: COLORS.surface },
  footer: { padding: 15, backgroundColor: COLORS.surface, borderTopWidth: 1, borderColor: COLORS.border },
  buttonText: { fontFamily: TYPOGRAPHY.bold, color: COLORS.surface, fontSize: 16 },
  saveDbButton: { backgroundColor: COLORS.primary, paddingVertical: 15, borderRadius: 8, alignItems: 'center', marginBottom: 10, elevation: 4 },
  saveDbButtonDone: { backgroundColor: COLORS.success },
  saveDbButtonDisabled: { opacity: 0.6 },
  startOverButton: { paddingVertical: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  startOverText: { fontFamily: TYPOGRAPHY.bold, color: COLORS.textSecondary, fontSize: 15 },
  editSaveBtn: { paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 15, elevation: 1 },
  editBtn: { backgroundColor: COLORS.accent },
  saveBtn: { backgroundColor: COLORS.success },
  editSaveText: { fontFamily: TYPOGRAPHY.bold, color: '#FFF', fontSize: 16 },
  playerWidget: { width: '100%', marginVertical: 15, alignItems: 'center' },
});

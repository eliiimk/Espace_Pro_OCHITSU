import React, { useState, useEffect } from 'react';
import { View, ScrollView, Platform, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { WebContainer } from '@/components/ui/web-container';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ProPatientsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';

  const params = useLocalSearchParams<{ add?: string }>();

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'pending'>('all');
  
  // Modal states
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');

  // Auto-open modal if directed from dashboard
  useEffect(() => {
    if (params.add === 'true') {
      setIsModalVisible(true);
    }
  }, [params.add]);

  const [patients, setPatients] = useState([
    { id: 1, name: 'Alice Dubois', age: 28, lastVisit: 'Aujourd\'hui', status: 'active', mood: 4, moodLabel: 'Bien' },
    { id: 2, name: 'Jean Martin', age: 34, lastVisit: 'Il y a 3 jours', status: 'active', mood: 2, moodLabel: 'Bof' },
    { id: 3, name: 'Sophie Bernard', age: 42, lastVisit: 'Il y a 1 semaine', status: 'pending', mood: null, moodLabel: 'Non renseigné' },
    { id: 4, name: 'Marc Lemaire', age: 55, lastVisit: 'Il y a 2 semaines', status: 'active', mood: 5, moodLabel: 'Super' },
  ]);

  const handleAddPatient = () => {
    if (!newName.trim() || !newAge.trim()) return;
    
    const newPatient = {
      id: Date.now(), // Unique ID based on timestamp
      name: newName,
      age: parseInt(newAge) || 30,
      lastVisit: 'À l\'instant',
      status: 'pending',
      mood: null,
      moodLabel: 'Non renseigné'
    };

    setPatients([newPatient, ...patients]);
    setIsModalVisible(false);
    setNewName('');
    setNewAge('');
  };

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getMoodColor = (mood: number | null) => {
    if (!mood) return '#E2E8F0'; // gray
    if (mood >= 4) return '#4ADE80'; // green
    if (mood === 3) return '#FBBF24'; // yellow
    return '#F87171'; // red
  };

  return (
    <View className="flex-1 bg-[#F2F1FA]">
      <ScrollView
        contentContainerStyle={{
          paddingTop: isWeb ? 40 : insets.top + 20,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        <WebContainer>
          <View className="px-6">
            <View className="flex-row items-center justify-between mb-6">
              <ThemedText className="text-3xl font-bold">Mes Patients</ThemedText>
              <TouchableOpacity 
                onPress={() => setIsModalVisible(true)}
                className="bg-[#9896D4] px-4 py-2 rounded-full flex-row items-center shadow-sm"
              >
                <IconSymbol name="plus" size={16} color="#FFF" />
                <ThemedText className="text-white font-bold text-sm ml-1">Nouveau</ThemedText>
              </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View className="bg-white rounded-xl p-3 mb-4 shadow-sm flex-row items-center border border-gray-100">
              <IconSymbol name="magnifyingglass" size={20} color="#94A3B8" />
              <TextInput
                className="flex-1 ml-2 text-base"
                placeholder="Rechercher un patient..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#94A3B8"
              />
            </View>

            {/* Filters */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
              <View className="flex-row gap-3">
                <TouchableOpacity 
                  onPress={() => setFilter('all')}
                  className={`px-4 py-2 rounded-full border ${filter === 'all' ? 'bg-[#9896D4] border-[#9896D4]' : 'bg-white border-gray-200'}`}
                >
                  <ThemedText className={filter === 'all' ? 'text-white font-bold' : 'text-gray-600'}>Tous</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => setFilter('active')}
                  className={`px-4 py-2 rounded-full border ${filter === 'active' ? 'bg-[#9896D4] border-[#9896D4]' : 'bg-white border-gray-200'}`}
                >
                  <ThemedText className={filter === 'active' ? 'text-white font-bold' : 'text-gray-600'}>Actifs</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => setFilter('pending')}
                  className={`px-4 py-2 rounded-full border ${filter === 'pending' ? 'bg-[#9896D4] border-[#9896D4]' : 'bg-white border-gray-200'}`}
                >
                  <ThemedText className={filter === 'pending' ? 'text-white font-bold' : 'text-gray-600'}>En attente</ThemedText>
                </TouchableOpacity>
              </View>
            </ScrollView>

            {/* Patient List */}
            {filteredPatients.length === 0 ? (
              <View className="items-center py-10">
                <ThemedText className="text-gray-500">Aucun patient trouvé.</ThemedText>
              </View>
            ) : (
              filteredPatients.map((patient) => (
                <TouchableOpacity 
                  key={patient.id} 
                  className="bg-white rounded-2xl p-4 shadow-sm mb-4 flex-row justify-between items-center border border-gray-50"
                  onPress={() => router.push(`/(pro)/patients/${patient.id}`)}
                  activeOpacity={0.7}
                >
                  <View className="flex-row items-center flex-1">
                    {/* Status/Mood Dot */}
                    <View 
                      className="w-3 h-3 rounded-full mr-4" 
                      style={{ backgroundColor: getMoodColor(patient.mood) }}
                    />
                    <View>
                      <View className="flex-row items-center gap-2">
                        <ThemedText className="font-bold text-lg">{patient.name}</ThemedText>
                        {patient.status === 'pending' && (
                          <View className="bg-yellow-100 px-2 py-0.5 rounded text-xs">
                            <ThemedText className="text-yellow-800 text-[10px] font-bold uppercase">Nouveau</ThemedText>
                          </View>
                        )}
                      </View>
                      <View className="flex-row items-center gap-3 mt-1">
                        <ThemedText className="text-gray-500">{patient.age} ans</ThemedText>
                        <View className="w-1 h-1 bg-gray-300 rounded-full" />
                        <ThemedText className="text-gray-500 italic text-xs">Humeur: {patient.moodLabel}</ThemedText>
                      </View>
                    </View>
                  </View>
                  <View className="bg-[#EAE9F4] px-3 py-1.5 rounded-full ml-2">
                    <ThemedText className="text-[#9896D4] text-xs font-bold">{patient.lastVisit}</ThemedText>
                  </View>
                </TouchableOpacity>
              ))
            )}

          </View>
        </WebContainer>
      </ScrollView>

      {/* Modal d'ajout de patient */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1 justify-end bg-black/40"
        >
          <View className="bg-white rounded-t-3xl p-6 shadow-lg border-t border-gray-100 max-w-3xl mx-auto w-full">
            <View className="flex-row justify-between items-center mb-6">
              <ThemedText className="text-2xl font-bold text-gray-800">Ajouter un patient</ThemedText>
              <TouchableOpacity onPress={() => setIsModalVisible(false)} className="bg-gray-100 p-2 rounded-full">
                <IconSymbol name="plus" size={20} color="#64748B" style={{ transform: [{ rotate: '45deg' }] }} />
              </TouchableOpacity>
            </View>

            <View className="mb-4">
              <ThemedText className="text-gray-600 font-bold mb-2">Prénom et Nom</ThemedText>
              <TextInput
                className="bg-[#F2F1FA] px-4 py-3 rounded-xl text-base border border-purple-50"
                placeholder="Ex: Jean Dupont"
                value={newName}
                onChangeText={setNewName}
              />
            </View>

            <View className="mb-6">
              <ThemedText className="text-gray-600 font-bold mb-2">Âge</ThemedText>
              <TextInput
                className="bg-[#F2F1FA] px-4 py-3 rounded-xl text-base border border-purple-50"
                placeholder="Ex: 30"
                keyboardType="numeric"
                value={newAge}
                onChangeText={setNewAge}
              />
            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity 
                className="flex-1 py-4 bg-gray-100 rounded-xl items-center"
                onPress={() => setIsModalVisible(false)}
              >
                <ThemedText className="font-bold text-gray-600">Annuler</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                className={`flex-1 py-4 rounded-xl items-center ${newName.trim() ? 'bg-[#9896D4]' : 'bg-gray-300'}`}
                onPress={handleAddPatient}
                disabled={!newName.trim()}
              >
                <ThemedText className="font-bold text-white">Ajouter</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

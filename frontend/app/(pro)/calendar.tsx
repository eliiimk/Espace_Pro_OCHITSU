import React, { useState, useEffect } from 'react';
import { View, ScrollView, Platform, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { WebContainer } from '@/components/ui/web-container';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ProCalendarScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';

  const [selectedDate, setSelectedDate] = useState(12);

  // Mock days for the current week
  const weekDays = [
    { day: 'Lun', date: 10 },
    { day: 'Mar', date: 11 },
    { day: 'Mer', date: 12 },
    { day: 'Jeu', date: 13 },
    { day: 'Ven', date: 14 },
    { day: 'Sam', date: 15 },
    { day: 'Dim', date: 16 },
  ];

  const params = useLocalSearchParams<{ add?: string }>();

  // Modal states
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newTime, setNewTime] = useState('');
  const [newPatient, setNewPatient] = useState('');

  // Auto-open modal if directed from dashboard
  useEffect(() => {
    if (params.add === 'true') {
      setIsModalVisible(true);
    }
  }, [params.add]);

  const [appointments, setAppointments] = useState<Record<number, any[]>>({
    12: [
      { id: '1', time: '10:00', duration: '1h', patient: 'Alice Dubois', type: 'Consultation de suivi', patientId: '1', status: 'upcoming' },
      { id: '2', time: '14:00', duration: '1h', patient: 'Jean Martin', type: 'Première séance', patientId: '2', status: 'upcoming' },
    ],
    13: [
      { id: '3', time: '09:00', duration: '45m', patient: 'Marc Lemaire', type: 'Consultation en visio', patientId: '4', status: 'upcoming' },
    ],
    14: [
      { id: '4', time: '11:00', duration: '1h', patient: 'Sophie Bernard', type: 'Consultation', patientId: '3', status: 'upcoming' },
      { id: '5', time: '16:00', duration: '1h', patient: 'Alice Dubois', type: 'Consultation de suivi', patientId: '1', status: 'upcoming' },
    ]
  });

  const handleAddAppointment = () => {
    if (!newTime.trim() || !newPatient.trim()) return;

    const newAppt = {
      id: Date.now().toString(),
      time: newTime,
      duration: '45m',
      patient: newPatient,
      type: 'Nouvelle consultation',
      patientId: 'new',
      status: 'upcoming'
    };

    const currentAppointments = appointments[selectedDate] || [];
    
    // Sort appointments by time
    const updatedAppointments = [...currentAppointments, newAppt].sort((a, b) => {
      return a.time.localeCompare(b.time);
    });

    setAppointments({
      ...appointments,
      [selectedDate]: updatedAppointments
    });

    setIsModalVisible(false);
    setNewTime('');
    setNewPatient('');
  };

  const selectedAppointments = appointments[selectedDate] || [];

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
              <ThemedText className="text-3xl font-bold">Agenda</ThemedText>
              <TouchableOpacity 
                onPress={() => setIsModalVisible(true)}
                className="bg-[#9896D4] w-10 h-10 rounded-full items-center justify-center shadow-sm"
              >
                <IconSymbol name="plus" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>

            {/* Sélecteur de semaine */}
            <View className="bg-white rounded-3xl p-4 shadow-sm mb-6 flex-row justify-between items-center border border-gray-50">
              {weekDays.map((d, index) => {
                const isSelected = selectedDate === d.date;
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setSelectedDate(d.date)}
                    className={`items-center justify-center p-2 rounded-2xl w-11 h-16 ${isSelected ? 'bg-[#9896D4] shadow-sm' : ''}`}
                  >
                    <ThemedText className={`text-xs mb-1 ${isSelected ? 'text-white/80 font-bold' : 'text-gray-400'}`}>{d.day}</ThemedText>
                    <ThemedText className={`text-lg font-black ${isSelected ? 'text-white' : 'text-gray-800'}`}>{d.date}</ThemedText>
                    {appointments[d.date] && !isSelected && (
                      <View className="w-1.5 h-1.5 rounded-full bg-[#9896D4] mt-1" />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <View className="flex-row items-center justify-between mb-4 mt-2">
              <ThemedText className="text-xl font-bold">Rendez-vous du {selectedDate} Mai</ThemedText>
              <ThemedText className="text-gray-500 font-bold bg-gray-100 px-3 py-1 rounded-full">{selectedAppointments.length}</ThemedText>
            </View>

            {/* Liste des rendez-vous pour la date sélectionnée */}
            {selectedAppointments.length === 0 ? (
              <View className="bg-white rounded-3xl p-8 shadow-sm items-center border border-gray-50 mt-2">
                <View className="bg-gray-100 p-4 rounded-full mb-4">
                  <IconSymbol name="calendar.badge.minus" size={32} color="#94A3B8" />
                </View>
                <ThemedText className="font-bold text-lg mb-2 text-gray-700">Aucun rendez-vous</ThemedText>
                <ThemedText className="text-gray-500 text-center">Vous n'avez pas de consultations prévues pour cette journée. Profitez-en pour vous reposer !</ThemedText>
                <TouchableOpacity 
                  onPress={() => setIsModalVisible(true)}
                  className="mt-6 border border-[#9896D4] px-6 py-2 rounded-xl"
                >
                  <ThemedText className="text-[#9896D4] font-bold">Ajouter un créneau</ThemedText>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="mt-2">
                {selectedAppointments.map((apt, index) => {
                  const isLast = index === selectedAppointments.length - 1;
                  return (
                    <View key={apt.id} className="flex-row mb-4">
                      {/* Time Column */}
                      <View className="w-14 items-center pt-3">
                        <ThemedText className="font-black text-gray-800">{apt.time}</ThemedText>
                        <ThemedText className="text-xs text-gray-400 mt-1">{apt.duration}</ThemedText>
                      </View>
                      
                      {/* Timeline Line & Dot Column */}
                      <View className="items-center px-3 relative">
                        {/* The vertical line extending downwards */}
                        {!isLast && <View className="absolute top-4 bottom-[-24px] w-0.5 bg-gray-200" />}
                        {/* The dot */}
                        <View className="w-4 h-4 rounded-full bg-[#9896D4] border-[3px] border-[#F2F1FA] mt-4 z-10" />
                      </View>
                      
                      {/* Appointment Card */}
                      <TouchableOpacity 
                        className="flex-1 bg-white rounded-2xl p-4 shadow-sm border-l-4 border-[#9896D4]"
                        onPress={() => router.push(`/(pro)/patients/${apt.patientId}`)}
                        activeOpacity={0.7}
                      >
                        <View className="flex-row justify-between items-start mb-2">
                          <ThemedText className="font-bold text-lg">{apt.patient}</ThemedText>
                          <IconSymbol name="video.fill" size={16} color={apt.type.includes('visio') ? '#3B82F6' : 'transparent'} />
                        </View>
                        <ThemedText className="text-gray-500 text-sm mb-3">{apt.type}</ThemedText>
                        <View className="flex-row gap-2">
                          <View className="bg-[#EAE9F4] px-3 py-1.5 rounded-lg">
                            <ThemedText className="text-[#9896D4] text-xs font-bold">Voir dossier</ThemedText>
                          </View>
                        </View>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            )}

          </View>
        </WebContainer>
      </ScrollView>

      {/* Modal d'ajout de RDV */}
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
              <ThemedText className="text-2xl font-bold text-gray-800">Nouveau Rendez-vous</ThemedText>
              <TouchableOpacity onPress={() => setIsModalVisible(false)} className="bg-gray-100 p-2 rounded-full">
                <IconSymbol name="plus" size={20} color="#64748B" style={{ transform: [{ rotate: '45deg' }] }} />
              </TouchableOpacity>
            </View>

            <View className="mb-4">
              <ThemedText className="text-gray-600 font-bold mb-2">Patient</ThemedText>
              <TextInput
                className="bg-[#F2F1FA] px-4 py-3 rounded-xl text-base border border-purple-50"
                placeholder="Nom du patient"
                value={newPatient}
                onChangeText={setNewPatient}
              />
            </View>

            <View className="mb-6">
              <ThemedText className="text-gray-600 font-bold mb-2">Heure (ex: 15:30)</ThemedText>
              <TextInput
                className="bg-[#F2F1FA] px-4 py-3 rounded-xl text-base border border-purple-50"
                placeholder="HH:MM"
                value={newTime}
                onChangeText={setNewTime}
                maxLength={5}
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
                className={`flex-1 py-4 rounded-xl items-center ${newTime.trim() && newPatient.trim() ? 'bg-[#9896D4]' : 'bg-gray-300'}`}
                onPress={handleAddAppointment}
                disabled={!newTime.trim() || !newPatient.trim()}
              >
                <ThemedText className="font-bold text-white">Confirmer</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

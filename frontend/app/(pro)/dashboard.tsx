import React from 'react';
import { View, ScrollView, Platform, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { WebContainer } from '@/components/ui/web-container';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ProDashboardScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';

  const appointments = [
    { id: '1', time: '10:00', patient: 'Alice Dubois', type: 'Consultation de suivi', patientId: '1' },
    { id: '2', time: '14:00', patient: 'Jean Martin', type: 'Première séance', patientId: '2' },
  ];

  const alerts = [
    { id: '1', title: 'Questionnaire rempli', message: 'Sophie Bernard a complété le test d\'anxiété (Score: Élevé)', type: 'warning', patientId: '3' },
    { id: '2', title: 'Baisse d\'humeur', message: 'Jean Martin a signalé un moral très bas (1/5) aujourd\'hui.', type: 'danger', patientId: '2' },
  ];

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
            <View className="flex-row items-center justify-between mb-2">
              <View>
                <ThemedText className="text-3xl font-bold">Bonjour, Dr. Smith</ThemedText>
                <ThemedText className="text-gray-500">Voici le résumé de votre journée de consultation.</ThemedText>
              </View>
              {/* Profile Avatar in Header */}
              <View className="w-12 h-12 bg-[#9896D4] rounded-full items-center justify-center shadow-sm">
                <ThemedText className="text-white font-bold text-lg">JS</ThemedText>
              </View>
            </View>

            {/* Actions Rapides */}
            <View className="flex-row gap-3 my-6">
              <TouchableOpacity 
                className="bg-[#9896D4] flex-1 py-3 rounded-2xl items-center flex-row justify-center shadow-sm"
                onPress={() => router.push({ pathname: '/(pro)/patients', params: { add: 'true' } })}
              >
                <IconSymbol name="plus" size={16} color="#FFF" />
                <ThemedText className="text-white font-bold ml-2 text-sm">Nouveau Patient</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                className="bg-white flex-1 py-3 rounded-2xl items-center flex-row justify-center border border-gray-100 shadow-sm"
                onPress={() => router.push({ pathname: '/(pro)/calendar', params: { add: 'true' } })}
              >
                <IconSymbol name="calendar" size={16} color="#9896D4" />
                <ThemedText className="text-gray-800 font-bold ml-2 text-sm">Ajouter un RDV</ThemedText>
              </TouchableOpacity>
            </View>

            {/* Statistiques Avancées */}
            <View className="flex-row justify-between mb-8 gap-4">
              <View className="bg-[#9896D4] rounded-3xl p-5 shadow-sm flex-1 relative overflow-hidden">
                <View className="absolute -right-4 -top-4 opacity-20">
                  <IconSymbol name="person.2.fill" size={100} color="#FFFFFF" />
                </View>
                <ThemedText className="text-white/80 text-sm font-bold uppercase mb-1">Patients Actifs</ThemedText>
                <ThemedText className="text-white text-4xl font-black mb-1">12</ThemedText>
                <ThemedText className="text-white/80 text-xs">+2 cette semaine</ThemedText>
              </View>
              
              <View className="bg-white rounded-3xl p-5 shadow-sm flex-1 border border-gray-100">
                <ThemedText className="text-gray-400 text-sm font-bold uppercase mb-1">Rendez-vous Auj.</ThemedText>
                <ThemedText className="text-gray-800 text-4xl font-black mb-1">4</ThemedText>
                <ThemedText className="text-green-500 text-xs font-bold">2 terminés</ThemedText>
              </View>
            </View>

            {/* Activité Récente (Remplace les simples alertes) */}
            <View className="mb-8">
              <View className="flex-row items-center justify-between mb-4">
                <ThemedText className="text-xl font-bold">Activité Récente</ThemedText>
                <TouchableOpacity>
                  <IconSymbol name="ellipsis" size={20} color="#94A3B8" />
                </TouchableOpacity>
              </View>
              {alerts.map((alert, index) => (
                <View key={alert.id} className="flex-row items-start mb-4">
                  <View className={`w-10 h-10 rounded-full items-center justify-center mr-3 mt-1 ${alert.type === 'danger' ? 'bg-red-100' : 'bg-blue-100'}`}>
                    <IconSymbol name={alert.type === 'danger' ? 'exclamationmark.triangle.fill' : 'book.fill'} size={18} color={alert.type === 'danger' ? '#EF4444' : '#3B82F6'} />
                  </View>
                  <View className="flex-1 bg-white p-3 rounded-2xl shadow-sm border border-gray-50">
                    <View className="flex-row justify-between items-center mb-1">
                      <ThemedText className="font-bold text-gray-800">{alert.title}</ThemedText>
                      <ThemedText className="text-gray-400 text-xs">Il y a 2h</ThemedText>
                    </View>
                    <ThemedText className="text-gray-600 text-sm leading-5 mb-2">{alert.message}</ThemedText>
                    <TouchableOpacity 
                      onPress={() => router.push(`/(pro)/patients/${alert.patientId}`)}
                      className="flex-row items-center"
                    >
                      <ThemedText className="text-[#9896D4] text-xs font-bold mr-1">Aller au dossier</ThemedText>
                      <IconSymbol name="arrow.right" size={12} color="#9896D4" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
              
              {/* Fake Activity for Realism */}
              <View className="flex-row items-start mb-4">
                  <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center mr-3 mt-1">
                    <IconSymbol name="book.closed.fill" size={18} color="#22C55E" />
                  </View>
                  <View className="flex-1 bg-white p-3 rounded-2xl shadow-sm border border-gray-50">
                    <View className="flex-row justify-between items-center mb-1">
                      <ThemedText className="font-bold text-gray-800">Facture payée</ThemedText>
                      <ThemedText className="text-gray-400 text-xs">Aujourd'hui</ThemedText>
                    </View>
                    <ThemedText className="text-gray-600 text-sm leading-5">La facture #F-2026-05 pour Alice Dubois a été réglée.</ThemedText>
                  </View>
              </View>
            </View>
            {/* Agenda du jour */}
            <View className="flex-row items-center justify-between mb-4">
              <ThemedText className="text-xl font-bold">Agenda du jour</ThemedText>
              <TouchableOpacity onPress={() => router.push('/(pro)/calendar')}>
                <ThemedText className="text-[#9896D4] font-bold text-sm">Voir tout le calendrier</ThemedText>
              </TouchableOpacity>
            </View>
            
            {appointments.map((apt) => (
              <View key={apt.id} className="bg-white rounded-2xl p-4 shadow-sm mb-4 border border-gray-100">
                <View className="flex-row justify-between items-start mb-3">
                  <View className="flex-row items-center">
                    <View className="bg-[#EAE9F4] px-3 py-2 rounded-xl mr-3">
                      <ThemedText className="font-black text-[#9896D4] text-lg">{apt.time}</ThemedText>
                    </View>
                    <View>
                      <ThemedText className="font-bold text-lg">{apt.patient}</ThemedText>
                      <ThemedText className="text-gray-500">{apt.type}</ThemedText>
                    </View>
                  </View>
                </View>
                <View className="flex-row gap-2 mt-2 pt-3 border-t border-gray-50">
                  <TouchableOpacity 
                    className="flex-1 bg-[#9896D4] py-3 rounded-xl items-center flex-row justify-center"
                    onPress={() => router.push(`/(pro)/patients/${apt.patientId}`)}
                  >
                    <IconSymbol name="play.fill" size={16} color="#FFF" />
                    <ThemedText className="text-white font-bold ml-2">Démarrer la séance</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    className="flex-1 bg-gray-100 py-3 rounded-xl items-center justify-center"
                    onPress={() => router.push(`/(pro)/patients/${apt.patientId}`)}
                  >
                    <ThemedText className="text-gray-700 font-bold">Voir le dossier</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

          </View>
        </WebContainer>
      </ScrollView>
    </View>
  );
}

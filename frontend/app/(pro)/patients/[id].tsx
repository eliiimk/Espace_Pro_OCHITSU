import React, { useState } from 'react';
import { View, ScrollView, Platform, TouchableOpacity, TextInput } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { WebContainer } from '@/components/ui/web-container';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function PatientDetailsScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';

  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'journal' | 'questionnaires' | 'activities'>('overview');
  const [newNote, setNewNote] = useState('');

  // Données mockées étendues basées sur le MCD complet
  const patient = {
    id,
    name: id === '1' ? 'Alice Dubois' : id === '2' ? 'Jean Martin' : 'Sophie Bernard',
    status: 'active',
    data_sharing: true,
    moodTrend: [
      { day: 'Lun', score: 3 },
      { day: 'Mar', score: 4 },
      { day: 'Mer', score: 2 },
      { day: 'Jeu', score: 4 },
      { day: 'Ven', score: 5 },
      { day: 'Sam', score: 4 },
      { day: 'Dim', score: 4 },
    ],
    notes: [
      { id: '1', date: '10 Mai 2026', title: 'Séance 3', content: 'Patiente très réceptive aujourd\'hui. Nous avons abordé les exercices de respiration.', tags: ['TCC', 'Progrès'] },
      { id: '2', date: '03 Mai 2026', title: 'Séance 2', content: 'Discussion autour des déclencheurs de stress professionnel. Bonne dynamique.', tags: ['Anxiété'] }
    ],
    sharedLogs: [
      { id: '1', date: '09 Mai 2026', type: 'mood', score: 4, note: 'Bonne journée dans l\'ensemble.' },
      { id: '2', date: '08 Mai 2026', type: 'journal', title: 'Réflexion', excerpt: 'Je me sens moins stressée depuis que je prends du temps pour moi le matin...' }
    ],
    questionnaires: [
      { id: 'q1', date: '01 Mai 2026', title: 'Évaluation de l\'anxiété (GAD-7)', score: 12, maxScore: 21, severity: 'Modérée' },
      { id: 'q2', date: '15 Avr 2026', title: 'Évaluation de la dépression (PHQ-9)', score: 8, maxScore: 27, severity: 'Légère' },
    ],
    activities: [
      { id: 'a1', date: '10 Mai 2026', title: 'Respiration Carrée', duration: '5 min', type: 'breathing' },
      { id: 'a2', date: '08 Mai 2026', title: 'Méditation Guidée', duration: '10 min', type: 'meditation' },
      { id: 'a3', date: '05 Mai 2026', title: 'Scanner Corporel', duration: '15 min', type: 'meditation' },
    ]
  };

  const getMoodColor = (score: number) => {
    if (score >= 4) return '#4ADE80';
    if (score === 3) return '#FBBF24';
    return '#F87171';
  };

  const renderTabs = () => {
    const tabs = [
      { id: 'overview', label: 'Aperçu' },
      { id: 'notes', label: 'Mes Notes' },
      { id: 'journal', label: `Journal ${patient.data_sharing ? '' : '🔒'}` },
      { id: 'questionnaires', label: 'Questionnaires' },
      { id: 'activities', label: 'Activités' },
      { id: 'documents', label: 'Docs & Factures' },
    ];

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="bg-white border-b border-gray-100 px-4">
        {tabs.map((tab) => (
          <TouchableOpacity 
            key={tab.id}
            onPress={() => setActiveTab(tab.id as any)}
            className={`py-4 mr-6 border-b-2 ${activeTab === tab.id ? 'border-[#9896D4]' : 'border-transparent'}`}
          >
            <ThemedText className={`font-bold ${activeTab === tab.id ? 'text-[#9896D4]' : 'text-gray-500'}`}>
              {tab.label}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  return (
    <View className="flex-1 bg-[#F2F1FA]">
      {/* Header */}
      <View 
        className="bg-white px-4 pb-4 flex-row items-center border-b border-gray-100"
        style={{ paddingTop: isWeb ? 20 : insets.top + 10 }}
      >
        <TouchableOpacity 
          onPress={() => router.back()} 
          className="p-2 mr-2"
        >
          <IconSymbol name="chevron.left" size={24} color="#9896D4" />
        </TouchableOpacity>
        <View className="flex-row items-center justify-between flex-1">
          <View>
            <ThemedText className="font-bold text-xl">{patient.name}</ThemedText>
            <ThemedText className="text-gray-500 text-sm">Dossier Patient #{id}</ThemedText>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity className="bg-blue-50 px-3 py-2 rounded-full flex-row items-center border border-blue-100 hidden md:flex">
              <IconSymbol name="envelope.fill" size={14} color="#3B82F6" />
              <ThemedText className="text-blue-600 font-bold text-xs ml-1">Contacter</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity className="bg-[#EAE9F4] p-2 rounded-full">
              <IconSymbol name="ellipsis" size={20} color="#9896D4" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {renderTabs()}

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <WebContainer>
          <View className="p-6">

            {/* TAB: Aperçu */}
            {activeTab === 'overview' && (
              <View>
                {/* Tendance de l'humeur */}
                <View className="bg-white rounded-2xl p-5 shadow-sm mb-6">
                  <ThemedText className="text-lg font-bold mb-4">Tendance de l'humeur (7 derniers jours)</ThemedText>
                  {!patient.data_sharing ? (
                    <ThemedText className="text-gray-500 text-center py-4">Partage non autorisé par le patient.</ThemedText>
                  ) : (
                    <View className="flex-row justify-between items-end h-32 px-2">
                      {patient.moodTrend.map((item, index) => (
                        <View key={index} className="items-center">
                          <View className="w-8 bg-gray-100 rounded-t-lg justify-end overflow-hidden" style={{ height: 100 }}>
                            <View 
                              className="w-full rounded-t-lg" 
                              style={{ 
                                height: `${(item.score / 5) * 100}%`, 
                                backgroundColor: getMoodColor(item.score) 
                              }} 
                            />
                          </View>
                          <ThemedText className="text-xs text-gray-400 mt-2">{item.day}</ThemedText>
                          <ThemedText className="text-xs font-bold mt-1">{item.score}/5</ThemedText>
                        </View>
                      ))}
                    </View>
                  )}
                </View>

                {/* Infos Générales */}
                <View className="bg-white rounded-2xl p-5 shadow-sm mb-6">
                  <ThemedText className="text-lg font-bold mb-4">Informations</ThemedText>
                  <View className="flex-row justify-between mb-3">
                    <ThemedText className="text-gray-500">Statut du suivi</ThemedText>
                    <View className="bg-green-100 px-2 py-1 rounded">
                      <ThemedText className="text-green-700 text-xs font-bold uppercase">{patient.status}</ThemedText>
                    </View>
                  </View>
                  <View className="flex-row justify-between">
                    <ThemedText className="text-gray-500">Partage de données</ThemedText>
                    <ThemedText className="font-bold">{patient.data_sharing ? 'Autorisé' : 'Refusé'}</ThemedText>
                  </View>
                </View>

                <ThemedText className="text-lg font-bold mb-4">Prochain Rendez-vous</ThemedText>
                <View className="bg-white rounded-2xl p-4 shadow-sm flex-row items-center border border-gray-100">
                  <View className="bg-[#EAE9F4] w-12 h-12 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="calendar" size={24} color="#9896D4" />
                  </View>
                  <View className="flex-1">
                    <ThemedText className="font-bold">12 Mai 2026 à 10:00</ThemedText>
                    <ThemedText className="text-gray-500 text-sm">Consultation de suivi</ThemedText>
                  </View>
                  <TouchableOpacity className="bg-gray-100 px-3 py-2 rounded-lg">
                    <ThemedText className="text-gray-600 text-xs font-bold">Modifier</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* TAB: Mes Notes */}
            {activeTab === 'notes' && (
              <View>
                <View className="bg-[#F2F2F7] border border-gray-200 rounded-2xl p-5 mb-6">
                  <ThemedText className="font-bold text-gray-700 mb-2">Ajouter une note (Privée)</ThemedText>
                  <TextInput
                    className="bg-white p-3 rounded-xl min-h-[100px] border border-gray-100"
                    placeholder="Écrivez vos observations ici..."
                    multiline
                    textAlignVertical="top"
                    value={newNote}
                    onChangeText={setNewNote}
                  />
                  <TouchableOpacity className="bg-[#9896D4] mt-3 p-3 rounded-xl items-center flex-row justify-center">
                    <IconSymbol name="plus" size={16} color="#FFF" />
                    <ThemedText className="text-white font-bold ml-2">Enregistrer la note</ThemedText>
                  </TouchableOpacity>
                </View>

                <ThemedText className="font-bold text-lg mb-4 text-gray-700">Historique des notes</ThemedText>
                {patient.notes.map(note => (
                  <View key={note.id} className="bg-white rounded-2xl p-5 shadow-sm mb-4 border-l-4 border-[#9896D4]">
                    <View className="flex-row justify-between mb-2">
                      <ThemedText className="font-bold text-lg">{note.title}</ThemedText>
                      <ThemedText className="text-gray-400 text-sm">{note.date}</ThemedText>
                    </View>
                    <View className="flex-row gap-2 mb-3 pb-2 border-b border-gray-50">
                      {note.tags.map((tag, idx) => (
                        <View key={idx} className={`px-2 py-0.5 rounded ${tag === 'Anxiété' ? 'bg-red-50' : tag === 'Progrès' ? 'bg-green-50' : 'bg-blue-50'}`}>
                          <ThemedText className={`text-[10px] font-bold uppercase ${tag === 'Anxiété' ? 'text-red-600' : tag === 'Progrès' ? 'text-green-600' : 'text-blue-600'}`}>#{tag}</ThemedText>
                        </View>
                      ))}
                    </View>
                    <ThemedText className="text-gray-700 leading-6">{note.content}</ThemedText>
                  </View>
                ))}
              </View>
            )}

            {/* TAB: Journal Partagé */}
            {activeTab === 'journal' && (
              <View>
                {!patient.data_sharing ? (
                  <View className="items-center justify-center py-12 bg-white rounded-2xl shadow-sm">
                    <View className="bg-gray-100 p-4 rounded-full mb-4">
                      <IconSymbol name="lock.fill" size={32} color="#94A3B8" />
                    </View>
                    <ThemedText className="font-bold text-lg mb-2">Accès restreint</ThemedText>
                    <ThemedText className="text-gray-500 text-center px-6">
                      Ce patient n'a pas autorisé le partage de son journal intime et de son humeur.
                    </ThemedText>
                  </View>
                ) : (
                  <View>
                    {patient.sharedLogs.map(log => (
                      <View key={log.id} className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                        <View className="flex-row justify-between mb-3 border-b border-gray-50 pb-2">
                          <View className="flex-row items-center gap-2">
                            <IconSymbol name={log.type === 'mood' ? 'face.smiling' : 'book.fill'} size={18} color="#9896D4" />
                            <ThemedText className="font-bold text-[#9896D4] uppercase text-xs">
                              {log.type === 'mood' ? 'Humeur' : 'Journal'}
                            </ThemedText>
                          </View>
                          <ThemedText className="text-gray-400 text-sm">{log.date}</ThemedText>
                        </View>
                        {log.type === 'mood' ? (
                          <View className="flex-row items-center mt-2">
                            <View 
                              className="w-10 h-10 rounded-full items-center justify-center mr-3"
                              style={{ backgroundColor: getMoodColor(log.score || 0) + '20' }}
                            >
                              <ThemedText className="font-bold" style={{ color: getMoodColor(log.score || 0) }}>{log.score}/5</ThemedText>
                            </View>
                            {log.note && <ThemedText className="text-gray-600 italic flex-1">"{log.note}"</ThemedText>}
                          </View>
                        ) : (
                          <View className="mt-2">
                            <ThemedText className="font-bold mb-2 text-lg">{log.title}</ThemedText>
                            <ThemedText className="text-gray-600 leading-6">"{log.excerpt}"</ThemedText>
                          </View>
                        )}
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}

            {/* TAB: Questionnaires */}
            {activeTab === 'questionnaires' && (
              <View>
                {patient.questionnaires.map(q => (
                  <View key={q.id} className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                    <View className="flex-row justify-between mb-2">
                      <ThemedText className="font-bold text-lg flex-1 mr-2">{q.title}</ThemedText>
                      <ThemedText className="text-gray-400 text-sm">{q.date}</ThemedText>
                    </View>
                    <View className="flex-row items-center justify-between mt-4">
                      <View>
                        <ThemedText className="text-gray-500 text-xs uppercase font-bold mb-1">Score Total</ThemedText>
                        <ThemedText className="text-2xl font-black text-[#9896D4]">{q.score}<ThemedText className="text-base text-gray-400 font-normal">/{q.maxScore}</ThemedText></ThemedText>
                      </View>
                      <View className="bg-orange-100 px-3 py-1.5 rounded-lg border border-orange-200">
                        <ThemedText className="text-orange-800 font-bold">Sévérité: {q.severity}</ThemedText>
                      </View>
                    </View>
                    <TouchableOpacity className="mt-4 pt-3 border-t border-gray-100 items-center">
                      <ThemedText className="text-[#9896D4] font-bold text-sm">Voir les réponses détaillées</ThemedText>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* TAB: Activités */}
            {activeTab === 'activities' && (
              <View>
                <ThemedText className="text-gray-500 mb-4 px-2">Suivi des exercices réalisés par le patient sur l'application Ochitsu.</ThemedText>
                {patient.activities.map(act => (
                  <View key={act.id} className="bg-white rounded-2xl p-4 shadow-sm mb-3 flex-row items-center border border-gray-50">
                    <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${act.type === 'breathing' ? 'bg-blue-100' : 'bg-purple-100'}`}>
                      <IconSymbol name={act.type === 'breathing' ? 'wind' : 'sparkles'} size={24} color={act.type === 'breathing' ? '#3B82F6' : '#A855F7'} />
                    </View>
                    <View className="flex-1">
                      <ThemedText className="font-bold text-lg">{act.title}</ThemedText>
                      <ThemedText className="text-gray-500 text-sm">{act.date}</ThemedText>
                    </View>
                    <View className="bg-gray-100 px-3 py-1.5 rounded-full">
                      <ThemedText className="text-gray-600 text-xs font-bold">{act.duration}</ThemedText>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* TAB: Documents & Facturation */}
            {activeTab === 'documents' && (
              <View>
                <View className="flex-row items-center justify-between mb-4 mt-2">
                  <ThemedText className="text-lg font-bold">Documents (1)</ThemedText>
                  <TouchableOpacity className="bg-[#9896D4] px-3 py-1.5 rounded-lg flex-row items-center">
                    <IconSymbol name="plus" size={14} color="#FFF" />
                    <ThemedText className="text-white font-bold text-xs ml-1">Ajouter</ThemedText>
                  </TouchableOpacity>
                </View>
                
                <View className="bg-white rounded-2xl p-4 shadow-sm mb-6 border border-gray-50 flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View className="bg-red-100 w-10 h-10 rounded-lg items-center justify-center mr-4">
                      <IconSymbol name="book.fill" size={20} color="#EF4444" />
                    </View>
                    <View>
                      <ThemedText className="font-bold">Formulaire de Consentement</ThemedText>
                      <ThemedText className="text-gray-400 text-xs">PDF • Signé le 01/05/2026</ThemedText>
                    </View>
                  </View>
                  <IconSymbol name="chevron.right" size={16} color="#CBD5E1" />
                </View>

                <ThemedText className="text-lg font-bold mb-4">Facturation & Séances</ThemedText>
                
                <View className="bg-white rounded-2xl p-4 shadow-sm mb-3 border border-gray-50 flex-row items-center">
                  <View className="bg-green-100 w-10 h-10 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="check" size={20} color="#22C55E" />
                  </View>
                  <View className="flex-1">
                    <ThemedText className="font-bold">Séance 3 - 10 Mai 2026</ThemedText>
                    <ThemedText className="text-gray-400 text-sm">Consultation de suivi</ThemedText>
                  </View>
                  <View className="items-end">
                    <ThemedText className="font-bold text-lg">60 €</ThemedText>
                    <ThemedText className="text-green-600 text-xs font-bold uppercase">Payée</ThemedText>
                  </View>
                </View>

                <View className="bg-white rounded-2xl p-4 shadow-sm mb-3 border border-gray-50 flex-row items-center opacity-70">
                  <View className="bg-gray-100 w-10 h-10 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="check" size={20} color="#94A3B8" />
                  </View>
                  <View className="flex-1">
                    <ThemedText className="font-bold">Séance 2 - 03 Mai 2026</ThemedText>
                    <ThemedText className="text-gray-400 text-sm">Consultation</ThemedText>
                  </View>
                  <View className="items-end">
                    <ThemedText className="font-bold text-lg text-gray-500">60 €</ThemedText>
                    <ThemedText className="text-gray-500 text-xs font-bold uppercase">Payée</ThemedText>
                  </View>
                </View>

              </View>
            )}

          </View>
        </WebContainer>
      </ScrollView>
    </View>
  );
}

import React, { useState } from 'react';
import { View, ScrollView, Platform, TouchableOpacity, TextInput, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { WebContainer } from '@/components/ui/web-container';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/contexts/auth-context';

export default function ProSettingsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const { signOut } = useAuth();

  const [visioEnabled, setVisioEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Mock data based on PRO_PROFILE
  const proProfile = {
    name: 'Dr. John Smith',
    specialty: 'Psychologue Clinicien',
    license_number: 'ADELI: 759312345',
    bio: 'Spécialisé dans les thérapies cognitivo-comportementales (TCC).',
    email: 'contact@drsmith-psy.com',
    phone: '+33 1 23 45 67 89',
    address: '12 Avenue des Champs-Élysées, 75008 Paris'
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
            <ThemedText className="text-3xl font-bold mb-6">Mon Cabinet</ThemedText>

            {/* Profil Principal */}
            <View className="bg-white rounded-3xl p-6 shadow-sm mb-6 flex-row items-center border border-purple-50">
              <View className="w-20 h-20 bg-[#9896D4] rounded-full items-center justify-center mr-5 shadow-sm">
                <ThemedText className="text-white text-3xl font-black">JS</ThemedText>
              </View>
              <View className="flex-1">
                <ThemedText className="text-xl font-bold">{proProfile.name}</ThemedText>
                <ThemedText className="text-[#9896D4] font-bold mb-1">{proProfile.specialty}</ThemedText>
                <View className="bg-gray-100 self-start px-2 py-1 rounded">
                  <ThemedText className="text-gray-600 text-xs font-bold">{proProfile.license_number}</ThemedText>
                </View>
              </View>
              <TouchableOpacity className="bg-gray-100 p-2 rounded-full">
                <IconSymbol name="pencil" size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            {/* Informations de Contact */}
            <ThemedText className="text-lg font-bold mb-3 text-gray-800">Coordonnées du cabinet</ThemedText>
            <View className="bg-white rounded-3xl p-2 shadow-sm mb-6 border border-purple-50">
              <View className="flex-row items-center p-4 border-b border-gray-50">
                <View className="bg-[#EAE9F4] w-10 h-10 rounded-full items-center justify-center mr-4">
                  <IconSymbol name="envelope.fill" size={18} color="#9896D4" />
                </View>
                <View className="flex-1">
                  <ThemedText className="text-gray-500 text-xs uppercase font-bold">Email</ThemedText>
                  <ThemedText className="font-bold">{proProfile.email}</ThemedText>
                </View>
              </View>
              <View className="flex-row items-center p-4 border-b border-gray-50">
                <View className="bg-[#EAE9F4] w-10 h-10 rounded-full items-center justify-center mr-4">
                  <IconSymbol name="phone.fill" size={18} color="#9896D4" />
                </View>
                <View className="flex-1">
                  <ThemedText className="text-gray-500 text-xs uppercase font-bold">Téléphone</ThemedText>
                  <ThemedText className="font-bold">{proProfile.phone}</ThemedText>
                </View>
              </View>
              <View className="flex-row items-center p-4">
                <View className="bg-[#EAE9F4] w-10 h-10 rounded-full items-center justify-center mr-4">
                  <IconSymbol name="mappin.circle.fill" size={18} color="#9896D4" />
                </View>
                <View className="flex-1">
                  <ThemedText className="text-gray-500 text-xs uppercase font-bold">Adresse</ThemedText>
                  <ThemedText className="font-bold">{proProfile.address}</ThemedText>
                </View>
              </View>
            </View>

            {/* Configuration */}
            <ThemedText className="text-lg font-bold mb-3 text-gray-800">Paramètres de consultation</ThemedText>
            <View className="bg-white rounded-3xl p-2 shadow-sm mb-6 border border-purple-50">
              <View className="flex-row items-center justify-between p-4 border-b border-gray-50">
                <View className="flex-row items-center">
                  <View className="bg-blue-100 w-10 h-10 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="video.fill" size={18} color="#3B82F6" />
                  </View>
                  <View>
                    <ThemedText className="font-bold">Téléconsultation (Visio)</ThemedText>
                    <ThemedText className="text-gray-500 text-sm">Autoriser les RDV en ligne</ThemedText>
                  </View>
                </View>
                <Switch 
                  value={visioEnabled} 
                  onValueChange={setVisioEnabled} 
                  trackColor={{ false: '#CBD5E1', true: '#9896D4' }}
                />
              </View>
              
              <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-50">
                <View className="flex-row items-center">
                  <View className="bg-orange-100 w-10 h-10 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="clock.fill" size={18} color="#F97316" />
                  </View>
                  <View>
                    <ThemedText className="font-bold">Horaires d'ouverture</ThemedText>
                    <ThemedText className="text-gray-500 text-sm">Lun - Ven : 09h00 - 18h00</ThemedText>
                  </View>
                </View>
                <IconSymbol name="chevron.right" size={16} color="#CBD5E1" />
              </TouchableOpacity>

              <View className="flex-row items-center justify-between p-4">
                <View className="flex-row items-center">
                  <View className="bg-purple-100 w-10 h-10 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="bell.fill" size={18} color="#A855F7" />
                  </View>
                  <View>
                    <ThemedText className="font-bold">Notifications d'alerte</ThemedText>
                    <ThemedText className="text-gray-500 text-sm">Recevoir un email d'urgence</ThemedText>
                  </View>
                </View>
                <Switch 
                  value={notificationsEnabled} 
                  onValueChange={setNotificationsEnabled} 
                  trackColor={{ false: '#CBD5E1', true: '#9896D4' }}
                />
              </View>
            </View>

            {/* Paramètres de Facturation & Abonnement */}
            <ThemedText className="text-lg font-bold mb-3 text-gray-800">Facturation & Abonnement</ThemedText>
            <View className="bg-white rounded-3xl p-2 shadow-sm mb-6 border border-purple-50">
              <View className="flex-row items-center justify-between p-4 border-b border-gray-50">
                <View className="flex-row items-center">
                  <View className="bg-green-100 w-10 h-10 rounded-full items-center justify-center mr-4">
                    <IconSymbol name="book.fill" size={18} color="#22C55E" />
                  </View>
                  <View>
                    <ThemedText className="font-bold text-[#9896D4]">Abonnement Ochitsu Pro</ThemedText>
                    <ThemedText className="text-green-600 text-xs font-bold uppercase mt-0.5">Plan Premium Actif</ThemedText>
                  </View>
                </View>
                <View className="items-end">
                  <ThemedText className="text-gray-500 text-xs">Renouvellement</ThemedText>
                  <ThemedText className="font-bold text-gray-700">12 Juin 2026</ThemedText>
                </View>
              </View>
              
              <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-50">
                <View className="flex-row items-center">
                  <IconSymbol name="plus" size={18} color="#64748B" />
                  <View className="ml-4">
                    <ThemedText className="font-bold">Modèles de documents</ThemedText>
                    <ThemedText className="text-gray-500 text-sm">Ordonnances, attestations...</ThemedText>
                  </View>
                </View>
                <IconSymbol name="chevron.right" size={16} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            {/* Sécurité et Déconnexion */}
            <ThemedText className="text-lg font-bold mb-3 text-gray-800">Compte & Sécurité</ThemedText>
            <View className="bg-white rounded-3xl p-2 shadow-sm mb-6 border border-purple-50">
              <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-50">
                <View className="flex-row items-center">
                  <IconSymbol name="lock.fill" size={18} color="#64748B" />
                  <ThemedText className="font-bold ml-4">Modifier le mot de passe</ThemedText>
                </View>
                <IconSymbol name="chevron.right" size={16} color="#CBD5E1" />
              </TouchableOpacity>
              
              <TouchableOpacity 
                onPress={signOut}
                className="flex-row items-center p-4"
              >
                <IconSymbol name="rectangle.portrait.and.arrow.right" size={18} color="#EF4444" />
                <ThemedText className="font-bold ml-4 text-red-500">Se déconnecter</ThemedText>
              </TouchableOpacity>
            </View>

          </View>
        </WebContainer>
      </ScrollView>
    </View>
  );
}

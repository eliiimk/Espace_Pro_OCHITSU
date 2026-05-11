import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  TouchableOpacity,
  View,
  StatusBar,
  Image,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { WebContainer } from '@/components/ui/web-container';
import { useAuth } from '@/contexts/auth-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function WelcomeScreen() {
  const { user, initialized, signInAnonymous } = useAuth();
  const isWeb = Platform.OS === 'web';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto-redirect if already logged in as Pro
  if (initialized && user) {
    setTimeout(() => {
      router.replace('/(pro)/dashboard');
    }, 0);
  }

  async function handleProLogin() {
    setLoading(true);
    try {
      if (!user) await signInAnonymous();
      router.replace('/(pro)/dashboard');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (!initialized) {
    return (
      <View className="flex-1 items-center justify-center bg-[#F2F1FA]">
        <ActivityIndicator size="large" color="#9896D4" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#F2F1FA] items-center justify-center">
      <StatusBar barStyle="dark-content" />

      <WebContainer maxWidth={isWeb ? 450 : 400} className="flex-1 w-full items-center justify-center px-6">
        <View className="bg-white p-8 rounded-3xl shadow-xl w-full items-center border border-purple-50">
          {/* Logo */}
          <Image
            source={require('@/assets/images/Ochitsu.png')}
            style={{ width: 120, height: 120, resizeMode: 'contain', marginBottom: 10 }}
          />

          {/* App Name */}
          <ThemedText className="text-[#9896D4] text-4xl font-black tracking-tighter mb-1">
            Ochitsu
          </ThemedText>

          {/* Tagline */}
          <View className="bg-[#EAE9F4] px-4 py-1.5 rounded-full mb-8">
            <ThemedText className="text-[#9896D4] text-center text-sm font-bold uppercase tracking-widest">
              Portail Praticien
            </ThemedText>
          </View>

          {/* Formulaire de connexion */}
          <View className="w-full gap-4 mb-8">
            <View className="bg-[#F9F9FB] border border-gray-100 rounded-xl px-4 flex-row items-center">
              <IconSymbol name="envelope.fill" size={18} color="#94A3B8" />
              <TextInput
                className="flex-1 p-4 text-base text-gray-800"
                placeholder="Email professionnel"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#94A3B8"
              />
            </View>

            <View className="bg-[#F9F9FB] border border-gray-100 rounded-xl px-4 flex-row items-center">
              <IconSymbol name="lock.fill" size={18} color="#94A3B8" />
              <TextInput
                className="flex-1 p-4 text-base text-gray-800"
                placeholder="Mot de passe"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholderTextColor="#94A3B8"
              />
            </View>
            
            <TouchableOpacity className="self-end mt-1">
              <ThemedText className="text-[#9896D4] font-bold text-sm">Mot de passe oublié ?</ThemedText>
            </TouchableOpacity>
          </View>

          {/* Bouton de connexion */}
          <TouchableOpacity
            onPress={handleProLogin}
            disabled={loading}
            activeOpacity={0.85}
            className="bg-[#9896D4] w-full py-4 rounded-xl items-center shadow-md flex-row justify-center"
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <ThemedText className="text-white font-bold text-lg mr-2">Se connecter</ThemedText>
                <IconSymbol name="arrow.right" size={18} color="#FFF" />
              </>
            )}
          </TouchableOpacity>
        </View>

        <ThemedText className="text-gray-400 text-center text-sm mt-8">
          Accès sécurisé réservé aux professionnels de santé agréés.
        </ThemedText>
      </WebContainer>
    </View>
  );
}

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Pencil,
  Mail,
  Phone,
  MapPin,
  Video,
  Clock,
  ChevronRight,
  Bell,
  Book,
  FileText,
  Lock,
  LogOut,
} from "lucide-react";

export default function ProSettingsScreen() {
  const router = useRouter();

  const [visioEnabled, setVisioEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const signOut = () => {
    // Fake signout
    router.replace("/");
  };

  // Mock data based on PRO_PROFILE
  const proProfile = {
    name: "Dr. John Smith",
    specialty: "Psychologue Clinicien",
    license_number: "ADELI: 759312345",
    bio: "Spécialisé dans les thérapies cognitivo-comportementales (TCC).",
    email: "contact@drsmith-psy.com",
    phone: "+33 1 23 45 67 89",
    address: "12 Avenue des Champs-Élysées, 75008 Paris",
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-32 pt-10 md:pt-14">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Mon Cabinet</h1>

      {/* Profil Principal */}
      <div className="mb-6 flex items-center rounded-3xl border border-purple-50 bg-white p-6 shadow-sm">
        <div className="mr-5 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-[#9896D4] shadow-sm">
          <span className="text-3xl font-black text-white">JS</span>
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900">{proProfile.name}</h2>
          <p className="mb-1 font-bold text-[#9896D4]">{proProfile.specialty}</p>
          <div className="inline-block rounded bg-gray-100 px-2 py-1">
            <span className="text-xs font-bold text-gray-600">
              {proProfile.license_number}
            </span>
          </div>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200">
          <Pencil size={20} className="text-slate-500" />
        </button>
      </div>

      {/* Informations de Contact */}
      <h3 className="mb-3 text-lg font-bold text-gray-800">
        Coordonnées du cabinet
      </h3>
      <div className="mb-6 rounded-3xl border border-purple-50 bg-white p-2 shadow-sm">
        <div className="flex items-center border-b border-gray-50 p-4">
          <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#EAE9F4]">
            <Mail size={18} className="text-[#9896D4]" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold uppercase text-gray-500">Email</span>
            <p className="font-bold text-gray-900">{proProfile.email}</p>
          </div>
        </div>
        <div className="flex items-center border-b border-gray-50 p-4">
          <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#EAE9F4]">
            <Phone size={18} className="text-[#9896D4]" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold uppercase text-gray-500">
              Téléphone
            </span>
            <p className="font-bold text-gray-900">{proProfile.phone}</p>
          </div>
        </div>
        <div className="flex items-center p-4">
          <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#EAE9F4]">
            <MapPin size={18} className="text-[#9896D4]" />
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold uppercase text-gray-500">
              Adresse
            </span>
            <p className="font-bold text-gray-900">{proProfile.address}</p>
          </div>
        </div>
      </div>

      {/* Configuration */}
      <h3 className="mb-3 text-lg font-bold text-gray-800">
        Paramètres de consultation
      </h3>
      <div className="mb-6 rounded-3xl border border-purple-50 bg-white p-2 shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-50 p-4">
          <div className="flex items-center">
            <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
              <Video size={18} className="text-blue-500" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Téléconsultation (Visio)</p>
              <p className="text-sm text-gray-500">Autoriser les RDV en ligne</p>
            </div>
          </div>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={visioEnabled}
              onChange={() => setVisioEnabled(!visioEnabled)}
            />
            <div className="peer h-6 w-11 rounded-full bg-slate-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#9896D4] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
          </label>
        </div>

        <button className="flex w-full items-center justify-between border-b border-gray-50 p-4 transition-colors hover:bg-gray-50">
          <div className="flex items-center">
            <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
              <Clock size={18} className="text-orange-500" />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900">Horaires d'ouverture</p>
              <p className="text-sm text-gray-500">Lun - Ven : 09h00 - 18h00</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-slate-300" />
        </button>

        <div className="flex items-center justify-between p-4">
          <div className="flex items-center">
            <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-purple-100">
              <Bell size={18} className="text-purple-500" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Notifications d'alerte</p>
              <p className="text-sm text-gray-500">Recevoir un email d'urgence</p>
            </div>
          </div>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={notificationsEnabled}
              onChange={() => setNotificationsEnabled(!notificationsEnabled)}
            />
            <div className="peer h-6 w-11 rounded-full bg-slate-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#9896D4] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
          </label>
        </div>
      </div>

      {/* Paramètres de Facturation & Abonnement */}
      <h3 className="mb-3 text-lg font-bold text-gray-800">
        Facturation & Abonnement
      </h3>
      <div className="mb-6 rounded-3xl border border-purple-50 bg-white p-2 shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-50 p-4">
          <div className="flex items-center">
            <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
              <Book size={18} className="text-green-500" />
            </div>
            <div>
              <p className="font-bold text-[#9896D4]">Abonnement Ochitsu Pro</p>
              <p className="mt-0.5 text-xs font-bold uppercase text-green-600">
                Plan Premium Actif
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Renouvellement</p>
            <p className="font-bold text-gray-700">12 Juin 2026</p>
          </div>
        </div>

        <button className="flex w-full items-center justify-between border-b border-gray-50 p-4 transition-colors hover:bg-gray-50">
          <div className="flex items-center">
            <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100">
              <FileText size={18} className="text-slate-500" />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900">Modèles de documents</p>
              <p className="text-sm text-gray-500">Ordonnances, attestations...</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-slate-300" />
        </button>
      </div>

      {/* Sécurité et Déconnexion */}
      <h3 className="mb-3 text-lg font-bold text-gray-800">
        Compte & Sécurité
      </h3>
      <div className="mb-6 rounded-3xl border border-purple-50 bg-white p-2 shadow-sm">
        <button className="flex w-full items-center justify-between border-b border-gray-50 p-4 transition-colors hover:bg-gray-50">
          <div className="flex items-center">
            <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100">
              <Lock size={18} className="text-slate-500" />
            </div>
            <span className="font-bold text-gray-900">Modifier le mot de passe</span>
          </div>
          <ChevronRight size={16} className="text-slate-300" />
        </button>

        <button
          onClick={signOut}
          className="flex w-full items-center p-4 transition-colors hover:bg-red-50"
        >
          <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
            <LogOut size={18} className="text-red-500" />
          </div>
          <span className="font-bold text-red-500">Se déconnecter</span>
        </button>
      </div>
    </div>
  );
}

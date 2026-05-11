"use client";

import React from "react";
import Link from "next/link";
import { Plus, Calendar, Users, AlertTriangle, Book, Ellipsis, ArrowRight, Play } from "lucide-react";

export default function ProDashboardScreen() {
  const appointments = [
    { id: "1", time: "10:00", patient: "Alice Dubois", type: "Consultation de suivi", patientId: "1" },
    { id: "2", time: "14:00", patient: "Jean Martin", type: "Première séance", patientId: "2" },
  ];

  const alerts = [
    { id: "1", title: "Questionnaire rempli", message: "Sophie Bernard a complété le test d'anxiété (Score: Élevé)", type: "warning", patientId: "3" },
    { id: "2", title: "Baisse d'humeur", message: "Jean Martin a signalé un moral très bas (1/5) aujourd'hui.", type: "danger", patientId: "2" },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-32 pt-10 md:pt-14">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bonjour, Dr. Smith</h1>
          <p className="text-gray-500">Voici le résumé de votre journée de consultation.</p>
        </div>
        {/* Profile Avatar in Header */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9896D4] shadow-sm">
          <span className="text-lg font-bold text-white">JS</span>
        </div>
      </div>

      {/* Actions Rapides */}
      <div className="my-6 flex flex-row gap-3">
        <Link
          href="/patients?add=true"
          className="flex flex-1 items-center justify-center rounded-2xl bg-[#9896D4] py-3 shadow-sm transition-opacity hover:opacity-90"
        >
          <Plus size={16} className="text-white" />
          <span className="ml-2 text-sm font-bold text-white">Nouveau Patient</span>
        </Link>
        <Link
          href="/calendar?add=true"
          className="flex flex-1 items-center justify-center rounded-2xl border border-gray-100 bg-white py-3 shadow-sm transition-opacity hover:opacity-90"
        >
          <Calendar size={16} className="text-[#9896D4]" />
          <span className="ml-2 text-sm font-bold text-gray-800">Ajouter un RDV</span>
        </Link>
      </div>

      {/* Statistiques Avancées */}
      <div className="mb-8 flex flex-row gap-4">
        <div className="relative flex-1 overflow-hidden rounded-3xl bg-[#9896D4] p-5 shadow-sm">
          <div className="absolute -right-4 -top-4 opacity-20">
            <Users size={100} className="text-white" />
          </div>
          <p className="mb-1 text-sm font-bold uppercase text-white/80">Patients Actifs</p>
          <p className="mb-1 text-4xl font-black text-white">12</p>
          <p className="text-xs text-white/80">+2 cette semaine</p>
        </div>

        <div className="flex-1 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="mb-1 text-sm font-bold uppercase text-gray-400">Rendez-vous Auj.</p>
          <p className="mb-1 text-4xl font-black text-gray-800">4</p>
          <p className="text-xs font-bold text-green-500">2 terminés</p>
        </div>
      </div>

      {/* Activité Récente */}
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Activité Récente</h2>
          <button className="text-slate-400 hover:text-slate-600">
            <Ellipsis size={20} />
          </button>
        </div>

        {alerts.map((alert) => (
          <div key={alert.id} className="mb-4 flex items-start">
            <div
              className={`mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full mr-3 ${
                alert.type === "danger" ? "bg-red-100" : "bg-blue-100"
              }`}
            >
              {alert.type === "danger" ? (
                <AlertTriangle size={18} className="text-red-500" />
              ) : (
                <Book size={18} className="text-blue-500" />
              )}
            </div>
            <div className="flex-1 rounded-2xl border border-gray-50 bg-white p-3 shadow-sm">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-bold text-gray-800">{alert.title}</span>
                <span className="text-xs text-gray-400">Il y a 2h</span>
              </div>
              <p className="mb-2 text-sm leading-5 text-gray-600">{alert.message}</p>
              <Link
                href={`/patients/${alert.patientId}`}
                className="flex items-center text-xs font-bold text-[#9896D4] hover:underline"
              >
                <span className="mr-1">Aller au dossier</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        ))}

        {/* Fake Activity for Realism */}
        <div className="mb-4 flex items-start">
          <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-100 mr-3">
            <Book size={18} className="text-green-500" />
          </div>
          <div className="flex-1 rounded-2xl border border-gray-50 bg-white p-3 shadow-sm">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-bold text-gray-800">Facture payée</span>
              <span className="text-xs text-gray-400">Aujourd'hui</span>
            </div>
            <p className="text-sm leading-5 text-gray-600">
              La facture #F-2026-05 pour Alice Dubois a été réglée.
            </p>
          </div>
        </div>
      </div>

      {/* Agenda du jour */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Agenda du jour</h2>
        <Link href="/calendar" className="text-sm font-bold text-[#9896D4] hover:underline">
          Voir tout le calendrier
        </Link>
      </div>

      {appointments.map((apt) => (
        <div key={apt.id} className="mb-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-start justify-between">
            <div className="flex items-center">
              <div className="mr-3 rounded-xl bg-[#EAE9F4] px-3 py-2">
                <span className="text-lg font-black text-[#9896D4]">{apt.time}</span>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{apt.patient}</p>
                <p className="text-gray-500">{apt.type}</p>
              </div>
            </div>
          </div>
          <div className="mt-2 flex gap-2 border-t border-gray-50 pt-3">
            <Link
              href={`/patients/${apt.patientId}`}
              className="flex flex-1 items-center justify-center rounded-xl bg-[#9896D4] py-3 text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <Play size={16} fill="currentColor" />
              <span className="ml-2 font-bold">Démarrer la séance</span>
            </Link>
            <Link
              href={`/patients/${apt.patientId}`}
              className="flex flex-1 items-center justify-center rounded-xl bg-gray-100 py-3 text-gray-700 transition-opacity hover:bg-gray-200"
            >
              <span className="font-bold">Voir le dossier</span>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

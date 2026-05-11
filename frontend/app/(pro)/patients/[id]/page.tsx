"use client";

import React, { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ChevronLeft, Mail, Ellipsis, Lock, Plus, Calendar, Wind, Sparkles, Book, Check, FileText } from "lucide-react";
import clsx from "clsx";

export default function PatientDetailsScreen() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [activeTab, setActiveTab] = useState<
    "overview" | "notes" | "journal" | "questionnaires" | "activities" | "documents"
  >("overview");
  const [newNote, setNewNote] = useState("");

  // Données mockées étendues basées sur le MCD complet
  const patient = {
    id,
    name: id === "1" ? "Alice Dubois" : id === "2" ? "Jean Martin" : "Sophie Bernard",
    status: "active",
    data_sharing: true,
    moodTrend: [
      { day: "Lun", score: 3 },
      { day: "Mar", score: 4 },
      { day: "Mer", score: 2 },
      { day: "Jeu", score: 4 },
      { day: "Ven", score: 5 },
      { day: "Sam", score: 4 },
      { day: "Dim", score: 4 },
    ],
    notes: [
      {
        id: "1",
        date: "10 Mai 2026",
        title: "Séance 3",
        content: "Patiente très réceptive aujourd'hui. Nous avons abordé les exercices de respiration.",
        tags: ["TCC", "Progrès"],
      },
      {
        id: "2",
        date: "03 Mai 2026",
        title: "Séance 2",
        content: "Discussion autour des déclencheurs de stress professionnel. Bonne dynamique.",
        tags: ["Anxiété"],
      },
    ],
    sharedLogs: [
      { id: "1", date: "09 Mai 2026", type: "mood", score: 4, note: "Bonne journée dans l'ensemble." },
      {
        id: "2",
        date: "08 Mai 2026",
        type: "journal",
        title: "Réflexion",
        excerpt: "Je me sens moins stressée depuis que je prends du temps pour moi le matin...",
      },
    ],
    questionnaires: [
      { id: "q1", date: "01 Mai 2026", title: "Évaluation de l'anxiété (GAD-7)", score: 12, maxScore: 21, severity: "Modérée" },
      { id: "q2", date: "15 Avr 2026", title: "Évaluation de la dépression (PHQ-9)", score: 8, maxScore: 27, severity: "Légère" },
    ],
    activities: [
      { id: "a1", date: "10 Mai 2026", title: "Respiration Carrée", duration: "5 min", type: "breathing" },
      { id: "a2", date: "08 Mai 2026", title: "Méditation Guidée", duration: "10 min", type: "meditation" },
      { id: "a3", date: "05 Mai 2026", title: "Scanner Corporel", duration: "15 min", type: "meditation" },
    ],
  };

  const getMoodColorClass = (score: number) => {
    if (score >= 4) return "bg-green-400";
    if (score === 3) return "bg-yellow-400";
    return "bg-red-400";
  };

  const tabs = [
    { id: "overview", label: "Aperçu" },
    { id: "notes", label: "Mes Notes" },
    { id: "journal", label: `Journal ${patient.data_sharing ? "" : "🔒"}` },
    { id: "questionnaires", label: "Questionnaires" },
    { id: "activities", label: "Activités" },
    { id: "documents", label: "Docs & Factures" },
  ] as const;

  return (
    <div className="flex h-full flex-col bg-[#F2F1FA] md:min-h-screen">
      {/* Header */}
      <div className="flex items-center border-b border-gray-100 bg-white px-4 pb-4 pt-6 md:pt-10">
        <button
          onClick={() => router.back()}
          className="mr-2 p-2 text-[#9896D4] transition-colors hover:text-[#7D7BBA]"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-1 items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{patient.name}</h1>
            <p className="text-sm text-gray-500">Dossier Patient #{id}</p>
          </div>
          <div className="flex gap-2">
            <button className="hidden items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-2 md:flex">
              <Mail size={14} className="text-blue-500" />
              <span className="ml-1 text-xs font-bold text-blue-600">Contacter</span>
            </button>
            <button className="rounded-full bg-[#EAE9F4] p-2 text-[#9896D4] transition-colors hover:bg-gray-200">
              <Ellipsis size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-100 bg-white px-4">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "mr-6 whitespace-nowrap border-b-2 py-4 font-bold transition-colors",
                activeTab === tab.id
                  ? "border-[#9896D4] text-[#9896D4]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto w-full max-w-5xl flex-1 overflow-y-auto px-6 pb-32 pt-6">
        {/* TAB: Aperçu */}
        {activeTab === "overview" && (
          <div>
            {/* Tendance de l'humeur */}
            <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-gray-900">
                Tendance de l'humeur (7 derniers jours)
              </h2>
              {!patient.data_sharing ? (
                <p className="py-4 text-center text-gray-500">
                  Partage non autorisé par le patient.
                </p>
              ) : (
                <div className="flex h-32 items-end justify-between px-2">
                  {patient.moodTrend.map((item, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="flex h-[100px] w-8 flex-col justify-end overflow-hidden rounded-t-lg bg-gray-100">
                        <div
                          className={clsx("w-full rounded-t-lg", getMoodColorClass(item.score))}
                          style={{ height: `${(item.score / 5) * 100}%` }}
                        />
                      </div>
                      <span className="mt-2 text-xs text-gray-400">{item.day}</span>
                      <span className="mt-1 text-xs font-bold text-gray-900">{item.score}/5</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Infos Générales */}
            <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Informations</h2>
              <div className="mb-3 flex justify-between">
                <span className="text-gray-500">Statut du suivi</span>
                <div className="rounded bg-green-100 px-2 py-1">
                  <span className="text-xs font-bold uppercase text-green-700">{patient.status}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Partage de données</span>
                <span className="font-bold text-gray-900">
                  {patient.data_sharing ? "Autorisé" : "Refusé"}
                </span>
              </div>
            </div>

            <h2 className="mb-4 text-lg font-bold text-gray-900">Prochain Rendez-vous</h2>
            <div className="flex items-center rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAE9F4]">
                <Calendar size={24} className="text-[#9896D4]" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900">12 Mai 2026 à 10:00</p>
                <p className="text-sm text-gray-500">Consultation de suivi</p>
              </div>
              <button className="rounded-lg bg-gray-100 px-3 py-2 transition-colors hover:bg-gray-200">
                <span className="text-xs font-bold text-gray-600">Modifier</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB: Mes Notes */}
        {activeTab === "notes" && (
          <div>
            <div className="mb-6 rounded-2xl border border-gray-200 bg-[#F2F2F7] p-5">
              <h2 className="mb-2 font-bold text-gray-700">Ajouter une note (Privée)</h2>
              <textarea
                className="min-h-[100px] w-full resize-none rounded-xl border border-gray-100 bg-white p-3 outline-none focus:border-[#9896D4]"
                placeholder="Écrivez vos observations ici..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
              />
              <button className="mt-3 flex items-center justify-center rounded-xl bg-[#9896D4] p-3 text-white transition-opacity hover:opacity-90">
                <Plus size={16} />
                <span className="ml-2 font-bold">Enregistrer la note</span>
              </button>
            </div>

            <h2 className="mb-4 text-lg font-bold text-gray-700">Historique des notes</h2>
            {patient.notes.map((note) => (
              <div
                key={note.id}
                className="mb-4 rounded-2xl border-l-4 border-[#9896D4] bg-white p-5 shadow-sm"
              >
                <div className="mb-2 flex justify-between">
                  <h3 className="text-lg font-bold text-gray-900">{note.title}</h3>
                  <span className="text-sm text-gray-400">{note.date}</span>
                </div>
                <div className="mb-3 flex gap-2 border-b border-gray-50 pb-2">
                  {note.tags.map((tag, idx) => (
                    <div
                      key={idx}
                      className={clsx(
                        "rounded px-2 py-0.5",
                        tag === "Anxiété" ? "bg-red-50" : tag === "Progrès" ? "bg-green-50" : "bg-blue-50"
                      )}
                    >
                      <span
                        className={clsx(
                          "text-[10px] font-bold uppercase",
                          tag === "Anxiété"
                            ? "text-red-600"
                            : tag === "Progrès"
                            ? "text-green-600"
                            : "text-blue-600"
                        )}
                      >
                        #{tag}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="leading-6 text-gray-700">{note.content}</p>
              </div>
            ))}
          </div>
        )}

        {/* TAB: Journal Partagé */}
        {activeTab === "journal" && (
          <div>
            {!patient.data_sharing ? (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-12 shadow-sm">
                <div className="mb-4 rounded-full bg-gray-100 p-4">
                  <Lock size={32} className="text-slate-400" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">Accès restreint</h3>
                <p className="px-6 text-center text-gray-500">
                  Ce patient n'a pas autorisé le partage de son journal intime et de son humeur.
                </p>
              </div>
            ) : (
              <div>
                {patient.sharedLogs.map((log) => (
                  <div key={log.id} className="mb-4 rounded-2xl bg-white p-5 shadow-sm">
                    <div className="mb-3 flex justify-between border-b border-gray-50 pb-2">
                      <div className="flex items-center gap-2">
                        {log.type === "mood" ? (
                          <div className={clsx("h-3 w-3 rounded-full", getMoodColorClass(log.score || 0))} />
                        ) : (
                          <Book size={18} className="text-[#9896D4]" />
                        )}
                        <span className="text-xs font-bold uppercase text-[#9896D4]">
                          {log.type === "mood" ? "Humeur" : "Journal"}
                        </span>
                      </div>
                      <span className="text-sm text-gray-400">{log.date}</span>
                    </div>
                    {log.type === "mood" ? (
                      <div className="mt-2 flex items-center">
                        <div
                          className={clsx(
                            "mr-3 flex h-10 w-10 items-center justify-center rounded-full opacity-20",
                            getMoodColorClass(log.score || 0)
                          )}
                        />
                        <div className="absolute ml-[14px]">
                          <span
                            className={clsx(
                              "font-bold",
                              log.score! >= 4
                                ? "text-green-600"
                                : log.score! === 3
                                ? "text-yellow-600"
                                : "text-red-600"
                            )}
                          >
                            {log.score}/5
                          </span>
                        </div>
                        {log.note && <p className="flex-1 italic text-gray-600">"{log.note}"</p>}
                      </div>
                    ) : (
                      <div className="mt-2">
                        <h4 className="mb-2 text-lg font-bold text-gray-900">{log.title}</h4>
                        <p className="leading-6 text-gray-600">"{log.excerpt}"</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: Questionnaires */}
        {activeTab === "questionnaires" && (
          <div>
            {patient.questionnaires.map((q) => (
              <div key={q.id} className="mb-4 rounded-2xl bg-white p-5 shadow-sm">
                <div className="mb-2 flex justify-between">
                  <h3 className="mr-2 flex-1 text-lg font-bold text-gray-900">{q.title}</h3>
                  <span className="text-sm text-gray-400">{q.date}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="mb-1 block text-xs font-bold uppercase text-gray-500">
                      Score Total
                    </span>
                    <span className="text-2xl font-black text-[#9896D4]">
                      {q.score}
                      <span className="text-base font-normal text-gray-400">/{q.maxScore}</span>
                    </span>
                  </div>
                  <div className="rounded-lg border border-orange-200 bg-orange-100 px-3 py-1.5">
                    <span className="font-bold text-orange-800">Sévérité: {q.severity}</span>
                  </div>
                </div>
                <button className="mt-4 flex w-full items-center justify-center border-t border-gray-100 pt-3">
                  <span className="text-sm font-bold text-[#9896D4] hover:underline">
                    Voir les réponses détaillées
                  </span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB: Activités */}
        {activeTab === "activities" && (
          <div>
            <p className="mb-4 px-2 text-gray-500">
              Suivi des exercices réalisés par le patient sur l'application Ochitsu.
            </p>
            {patient.activities.map((act) => (
              <div
                key={act.id}
                className="mb-3 flex items-center rounded-2xl border border-gray-50 bg-white p-4 shadow-sm"
              >
                <div
                  className={clsx(
                    "mr-4 flex h-12 w-12 items-center justify-center rounded-full",
                    act.type === "breathing" ? "bg-blue-100" : "bg-purple-100"
                  )}
                >
                  {act.type === "breathing" ? (
                    <Wind size={24} className="text-blue-500" />
                  ) : (
                    <Sparkles size={24} className="text-purple-500" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-gray-900">{act.title}</h4>
                  <span className="text-sm text-gray-500">{act.date}</span>
                </div>
                <div className="rounded-full bg-gray-100 px-3 py-1.5">
                  <span className="text-xs font-bold text-gray-600">{act.duration}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: Documents */}
        {activeTab === "documents" && (
          <div>
            <div className="mb-4 mt-2 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Documents (1)</h2>
              <button className="flex items-center rounded-lg bg-[#9896D4] px-3 py-1.5 transition-opacity hover:opacity-90">
                <Plus size={14} className="text-white" />
                <span className="ml-1 text-xs font-bold text-white">Ajouter</span>
              </button>
            </div>

            <div className="mb-6 flex items-center justify-between rounded-2xl border border-gray-50 bg-white p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
                  <FileText size={20} className="text-red-500" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Formulaire de Consentement</p>
                  <p className="text-xs text-gray-400">PDF • Signé le 01/05/2026</p>
                </div>
              </div>
              <ChevronLeft size={16} className="rotate-180 text-slate-300" />
            </div>

            <h2 className="mb-4 text-lg font-bold text-gray-900">Facturation & Séances</h2>

            <div className="mb-3 flex items-center rounded-2xl border border-gray-50 bg-white p-4 shadow-sm">
              <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <Check size={20} className="text-green-500" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900">Séance 3 - 10 Mai 2026</p>
                <p className="text-sm text-gray-400">Consultation de suivi</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">60 €</p>
                <p className="text-xs font-bold uppercase text-green-600">Payée</p>
              </div>
            </div>

            <div className="mb-3 flex items-center rounded-2xl border border-gray-50 bg-white p-4 shadow-sm opacity-70">
              <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <Check size={20} className="text-gray-400" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900">Séance 2 - 03 Mai 2026</p>
                <p className="text-sm text-gray-400">Consultation</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-500">60 €</p>
                <p className="text-xs font-bold uppercase text-gray-500">Payée</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, Search, X } from "lucide-react";
import clsx from "clsx";

function ProPatientsScreenInner() {
  const searchParams = useSearchParams();
  const addParam = searchParams.get("add");

  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "pending">("all");

  // Modal states
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");

  // Auto-open modal if directed from dashboard
  useEffect(() => {
    if (addParam === "true") {
      setIsModalVisible(true);
    }
  }, [addParam]);

  const [patients, setPatients] = useState([
    { id: 1, name: "Alice Dubois", age: 28, lastVisit: "Aujourd'hui", status: "active", mood: 4, moodLabel: "Bien" },
    { id: 2, name: "Jean Martin", age: 34, lastVisit: "Il y a 3 jours", status: "active", mood: 2, moodLabel: "Bof" },
    { id: 3, name: "Sophie Bernard", age: 42, lastVisit: "Il y a 1 semaine", status: "pending", mood: null, moodLabel: "Non renseigné" },
    { id: 4, name: "Marc Lemaire", age: 55, lastVisit: "Il y a 2 semaines", status: "active", mood: 5, moodLabel: "Super" },
  ]);

  const handleAddPatient = () => {
    if (!newName.trim() || !newAge.trim()) return;

    const newPatient = {
      id: Date.now(),
      name: newName,
      age: parseInt(newAge) || 30,
      lastVisit: "À l'instant",
      status: "pending",
      mood: null,
      moodLabel: "Non renseigné",
    };

    setPatients([newPatient, ...patients]);
    setIsModalVisible(false);
    setNewName("");
    setNewAge("");
  };

  const filteredPatients = patients.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getMoodColorClass = (mood: number | null) => {
    if (!mood) return "bg-gray-200";
    if (mood >= 4) return "bg-green-400";
    if (mood === 3) return "bg-yellow-400";
    return "bg-red-400";
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-32 pt-10 md:pt-14 relative">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Mes Patients</h1>
        <button
          onClick={() => setIsModalVisible(true)}
          className="flex items-center rounded-full bg-[#9896D4] px-4 py-2 shadow-sm transition-opacity hover:opacity-90"
        >
          <Plus size={16} className="text-white" />
          <span className="ml-1 text-sm font-bold text-white">Nouveau</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-4 flex items-center rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
        <Search size={20} className="text-slate-400" />
        <input
          type="text"
          className="ml-2 w-full bg-transparent text-base outline-none placeholder:text-slate-400"
          placeholder="Rechercher un patient..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setFilter("all")}
          className={clsx(
            "whitespace-nowrap rounded-full border px-4 py-2 transition-colors",
            filter === "all" ? "border-[#9896D4] bg-[#9896D4] font-bold text-white" : "border-gray-200 bg-white text-gray-600"
          )}
        >
          Tous
        </button>
        <button
          onClick={() => setFilter("active")}
          className={clsx(
            "whitespace-nowrap rounded-full border px-4 py-2 transition-colors",
            filter === "active" ? "border-[#9896D4] bg-[#9896D4] font-bold text-white" : "border-gray-200 bg-white text-gray-600"
          )}
        >
          Actifs
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={clsx(
            "whitespace-nowrap rounded-full border px-4 py-2 transition-colors",
            filter === "pending" ? "border-[#9896D4] bg-[#9896D4] font-bold text-white" : "border-gray-200 bg-white text-gray-600"
          )}
        >
          En attente
        </button>
      </div>

      {/* Patient List */}
      {filteredPatients.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-gray-500">Aucun patient trouvé.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredPatients.map((patient) => (
            <Link
              href={`/patients/${patient.id}`}
              key={patient.id}
              className="flex items-center justify-between rounded-2xl border border-gray-50 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex flex-1 items-center">
                {/* Status/Mood Dot */}
                <div className={`mr-4 h-3 w-3 rounded-full ${getMoodColorClass(patient.mood)}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900">{patient.name}</span>
                    {patient.status === "pending" && (
                      <span className="rounded bg-yellow-100 px-2 py-0.5 text-[10px] font-bold uppercase text-yellow-800">
                        Nouveau
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-gray-500">{patient.age} ans</span>
                    <div className="h-1 w-1 rounded-full bg-gray-300" />
                    <span className="text-xs italic text-gray-500">Humeur: {patient.moodLabel}</span>
                  </div>
                </div>
              </div>
              <div className="ml-2 rounded-full bg-[#EAE9F4] px-3 py-1.5">
                <span className="text-xs font-bold text-[#9896D4]">{patient.lastVisit}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Modal d'ajout de patient */}
      {isModalVisible && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
          <div className="w-full max-w-lg rounded-t-3xl border-t border-gray-100 bg-white p-6 shadow-lg sm:rounded-3xl sm:border-none animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 sm:zoom-in-95">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Ajouter un patient</h2>
              <button
                onClick={() => setIsModalVisible(false)}
                className="rounded-full bg-gray-100 p-2 hover:bg-gray-200 transition-colors"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="mb-4 flex flex-col">
              <label className="mb-2 font-bold text-gray-600">Prénom et Nom</label>
              <input
                type="text"
                className="rounded-xl border border-purple-50 bg-[#F2F1FA] px-4 py-3 text-base outline-none focus:border-[#9896D4]"
                placeholder="Ex: Jean Dupont"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>

            <div className="mb-6 flex flex-col">
              <label className="mb-2 font-bold text-gray-600">Âge</label>
              <input
                type="number"
                className="rounded-xl border border-purple-50 bg-[#F2F1FA] px-4 py-3 text-base outline-none focus:border-[#9896D4]"
                placeholder="Ex: 30"
                value={newAge}
                onChange={(e) => setNewAge(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setIsModalVisible(false)}
                className="flex-1 rounded-xl bg-gray-100 py-4 font-bold text-gray-600 transition-colors hover:bg-gray-200"
              >
                Annuler
              </button>
              <button
                onClick={handleAddPatient}
                disabled={!newName.trim()}
                className={clsx(
                  "flex-1 rounded-xl py-4 font-bold text-white transition-opacity",
                  newName.trim() ? "bg-[#9896D4] hover:opacity-90" : "bg-gray-300"
                )}
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProPatientsScreen() {
  return (
    <Suspense fallback={<div className="flex h-full items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#9896D4] border-t-transparent" /></div>}>
      <ProPatientsScreenInner />
    </Suspense>
  );
}

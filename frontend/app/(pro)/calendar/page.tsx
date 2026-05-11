"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, CalendarX2, Video, X } from "lucide-react";
import clsx from "clsx";

function ProCalendarScreenInner() {
  const searchParams = useSearchParams();
  const addParam = searchParams.get("add");

  const [selectedDate, setSelectedDate] = useState(12);

  // Mock days for the current week
  const weekDays = [
    { day: "Lun", date: 10 },
    { day: "Mar", date: 11 },
    { day: "Mer", date: 12 },
    { day: "Jeu", date: 13 },
    { day: "Ven", date: 14 },
    { day: "Sam", date: 15 },
    { day: "Dim", date: 16 },
  ];

  // Modal states
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newTime, setNewTime] = useState("");
  const [newPatient, setNewPatient] = useState("");

  // Auto-open modal if directed from dashboard
  useEffect(() => {
    if (addParam === "true") {
      setIsModalVisible(true);
    }
  }, [addParam]);

  const [appointments, setAppointments] = useState<Record<number, any[]>>({
    12: [
      { id: "1", time: "10:00", duration: "1h", patient: "Alice Dubois", type: "Consultation de suivi", patientId: "1", status: "upcoming" },
      { id: "2", time: "14:00", duration: "1h", patient: "Jean Martin", type: "Première séance", patientId: "2", status: "upcoming" },
    ],
    13: [
      { id: "3", time: "09:00", duration: "45m", patient: "Marc Lemaire", type: "Consultation en visio", patientId: "4", status: "upcoming" },
    ],
    14: [
      { id: "4", time: "11:00", duration: "1h", patient: "Sophie Bernard", type: "Consultation", patientId: "3", status: "upcoming" },
      { id: "5", time: "16:00", duration: "1h", patient: "Alice Dubois", type: "Consultation de suivi", patientId: "1", status: "upcoming" },
    ],
  });

  const handleAddAppointment = () => {
    if (!newTime.trim() || !newPatient.trim()) return;

    const newAppt = {
      id: Date.now().toString(),
      time: newTime,
      duration: "45m",
      patient: newPatient,
      type: "Nouvelle consultation",
      patientId: "new",
      status: "upcoming",
    };

    const currentAppointments = appointments[selectedDate] || [];

    // Sort appointments by time
    const updatedAppointments = [...currentAppointments, newAppt].sort((a, b) => {
      return a.time.localeCompare(b.time);
    });

    setAppointments({
      ...appointments,
      [selectedDate]: updatedAppointments,
    });

    setIsModalVisible(false);
    setNewTime("");
    setNewPatient("");
  };

  const selectedAppointments = appointments[selectedDate] || [];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-32 pt-10 md:pt-14 relative">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Agenda</h1>
        <button
          onClick={() => setIsModalVisible(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9896D4] shadow-sm transition-opacity hover:opacity-90"
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      {/* Sélecteur de semaine */}
      <div className="mb-6 flex items-center justify-between rounded-3xl border border-gray-50 bg-white p-4 shadow-sm overflow-x-auto scrollbar-hide">
        {weekDays.map((d, index) => {
          const isSelected = selectedDate === d.date;
          return (
            <button
              key={index}
              onClick={() => setSelectedDate(d.date)}
              className={clsx(
                "flex h-16 w-11 flex-col items-center justify-center rounded-2xl p-2 transition-all shrink-0",
                isSelected && "bg-[#9896D4] shadow-sm"
              )}
            >
              <span className={clsx("mb-1 text-xs", isSelected ? "font-bold text-white/80" : "text-gray-400")}>
                {d.day}
              </span>
              <span className={clsx("text-lg font-black", isSelected ? "text-white" : "text-gray-800")}>
                {d.date}
              </span>
              {appointments[d.date] && !isSelected && (
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#9896D4]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mb-4 mt-2 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Rendez-vous du {selectedDate} Mai</h2>
        <span className="rounded-full bg-gray-100 px-3 py-1 font-bold text-gray-500">
          {selectedAppointments.length}
        </span>
      </div>

      {/* Liste des rendez-vous pour la date sélectionnée */}
      {selectedAppointments.length === 0 ? (
        <div className="mt-2 flex flex-col items-center rounded-3xl border border-gray-50 bg-white p-8 shadow-sm">
          <div className="mb-4 rounded-full bg-gray-100 p-4">
            <CalendarX2 size={32} className="text-slate-400" />
          </div>
          <h3 className="mb-2 text-lg font-bold text-gray-700">Aucun rendez-vous</h3>
          <p className="text-center text-gray-500">
            Vous n'avez pas de consultations prévues pour cette journée. Profitez-en pour vous reposer !
          </p>
          <button
            onClick={() => setIsModalVisible(true)}
            className="mt-6 rounded-xl border border-[#9896D4] px-6 py-2 transition-colors hover:bg-purple-50"
          >
            <span className="font-bold text-[#9896D4]">Ajouter un créneau</span>
          </button>
        </div>
      ) : (
        <div className="mt-2 flex flex-col">
          {selectedAppointments.map((apt, index) => {
            const isLast = index === selectedAppointments.length - 1;
            return (
              <div key={apt.id} className="mb-4 flex flex-row">
                {/* Time Column */}
                <div className="flex w-14 flex-col items-center pt-3 shrink-0">
                  <span className="font-black text-gray-800">{apt.time}</span>
                  <span className="mt-1 text-xs text-gray-400">{apt.duration}</span>
                </div>

                {/* Timeline Line & Dot Column */}
                <div className="relative flex flex-col items-center px-3">
                  {/* The vertical line extending downwards */}
                  {!isLast && <div className="absolute bottom-[-24px] top-4 w-0.5 bg-gray-200" />}
                  {/* The dot */}
                  <div className="z-10 mt-4 h-4 w-4 rounded-full border-[3px] border-[#F2F1FA] bg-[#9896D4]" />
                </div>

                {/* Appointment Card */}
                <Link
                  href={`/patients/${apt.patientId}`}
                  className="flex flex-1 flex-col rounded-2xl border-l-4 border-y border-r border-[#9896D4] border-y-transparent border-r-transparent bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <span className="text-lg font-bold text-gray-900">{apt.patient}</span>
                    {apt.type.includes("visio") && <Video size={16} className="text-blue-500" />}
                  </div>
                  <span className="mb-3 text-sm text-gray-500">{apt.type}</span>
                  <div className="flex gap-2">
                    <div className="rounded-lg bg-[#EAE9F4] px-3 py-1.5">
                      <span className="text-xs font-bold text-[#9896D4]">Voir dossier</span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal d'ajout de RDV */}
      {isModalVisible && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
          <div className="w-full max-w-lg rounded-t-3xl border-t border-gray-100 bg-white p-6 shadow-lg sm:rounded-3xl sm:border-none animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 sm:zoom-in-95">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Nouveau Rendez-vous</h2>
              <button
                onClick={() => setIsModalVisible(false)}
                className="rounded-full bg-gray-100 p-2 hover:bg-gray-200 transition-colors"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="mb-4 flex flex-col">
              <label className="mb-2 font-bold text-gray-600">Patient</label>
              <input
                type="text"
                className="rounded-xl border border-purple-50 bg-[#F2F1FA] px-4 py-3 text-base outline-none focus:border-[#9896D4]"
                placeholder="Nom du patient"
                value={newPatient}
                onChange={(e) => setNewPatient(e.target.value)}
              />
            </div>

            <div className="mb-6 flex flex-col">
              <label className="mb-2 font-bold text-gray-600">Heure (ex: 15:30)</label>
              <input
                type="text"
                className="rounded-xl border border-purple-50 bg-[#F2F1FA] px-4 py-3 text-base outline-none focus:border-[#9896D4]"
                placeholder="HH:MM"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                maxLength={5}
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
                onClick={handleAddAppointment}
                disabled={!newTime.trim() || !newPatient.trim()}
                className={clsx(
                  "flex-1 rounded-xl py-4 font-bold text-white transition-opacity",
                  newTime.trim() && newPatient.trim() ? "bg-[#9896D4] hover:opacity-90" : "bg-gray-300"
                )}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProCalendarScreen() {
  return (
    <Suspense fallback={<div className="flex h-full items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#9896D4] border-t-transparent" /></div>}>
      <ProCalendarScreenInner />
    </Suspense>
  );
}

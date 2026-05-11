"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";

export default function WelcomeScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Simuler l'initialisation
    setInitialized(true);
  }, []);

  async function handleProLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulation d'un login
      await new Promise((resolve) => setTimeout(resolve, 800));
      router.replace("/dashboard"); // we will make app/(pro) standard routes, e.g. /dashboard
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (!initialized) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F2F1FA]">
        <Loader2 className="h-10 w-10 animate-spin text-[#9896D4]" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F2F1FA] p-6">
      <div className="w-full max-w-[400px]">
        <div className="flex flex-col items-center rounded-3xl border border-purple-50 bg-white p-8 shadow-xl">
          {/* Logo */}
          <div className="relative mb-2 h-[120px] w-[120px]">
            <Image
              src="/images/Ochitsu.png"
              alt="Ochitsu Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* App Name */}
          <h1 className="mb-1 text-4xl font-black tracking-tighter text-[#9896D4]">
            Ochitsu
          </h1>

          {/* Tagline */}
          <div className="mb-8 rounded-full bg-[#EAE9F4] px-4 py-1.5">
            <span className="text-center text-sm font-bold uppercase tracking-widest text-[#9896D4]">
              Portail Praticien
            </span>
          </div>

          {/* Formulaire de connexion */}
          <form onSubmit={handleProLogin} className="w-full">
            <div className="mb-4 flex flex-col gap-4">
              <div className="flex items-center rounded-xl border border-gray-100 bg-[#F9F9FB] px-4">
                <Mail className="h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  className="w-full bg-transparent p-4 text-base text-gray-800 outline-none placeholder:text-slate-400"
                  placeholder="Email professionnel"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center rounded-xl border border-gray-100 bg-[#F9F9FB] px-4">
                <Lock className="h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  className="w-full bg-transparent p-4 text-base text-gray-800 outline-none placeholder:text-slate-400"
                  placeholder="Mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="button"
                className="mt-1 self-end text-sm font-bold text-[#9896D4] hover:underline"
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-[#9896D4] py-4 shadow-md transition-opacity hover:opacity-90 disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin text-white" />
              ) : (
                <>
                  <span className="mr-2 text-lg font-bold text-white">
                    Se connecter
                  </span>
                  <ArrowRight className="h-5 w-5 text-white" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-sm text-gray-400">
          Accès sécurisé réservé aux professionnels de santé agréés.
        </p>
      </div>
    </div>
  );
}

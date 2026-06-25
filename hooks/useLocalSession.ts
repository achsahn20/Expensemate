"use client";

import { useCallback, useEffect, useState } from "react";

import { ActionResult, LocalSession, SignInDraft } from "@/types";
import { storage } from "@/utils/storage";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function useLocalSession() {
  const [session, setSession] = useState<LocalSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSession(storage.getSession());
    setHydrated(true);
  }, []);

  const signIn = useCallback((data: SignInDraft): ActionResult => {
    const name = data.name.trim();
    const email = data.email.trim().toLowerCase();

    if (!name) {
      return { success: false, error: "Name is required." };
    }

    if (!email) {
      return { success: false, error: "Email is required." };
    }

    if (!isValidEmail(email)) {
      return { success: false, error: "Enter a valid email address." };
    }

    const nextSession: LocalSession = {
      name,
      email,
      signedInAt: new Date().toISOString(),
    };

    storage.setSession(nextSession);
    setSession(nextSession);

    return { success: true };
  }, []);

  const signOut = useCallback(() => {
    storage.clearSession();
    setSession(null);
  }, []);

  return {
    session,
    hydrated,
    signIn,
    signOut,
  };
}

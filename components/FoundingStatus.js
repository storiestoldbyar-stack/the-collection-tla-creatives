"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";

const FoundingStatusContext = createContext({
  loading: true,
  seatsLeft: null,
  totalSeats: 12,
  isFull: false,
});

export function FoundingStatusProvider({ children }) {
  const [state, setState] = useState({
    loading: true,
    seatsLeft: null,
    totalSeats: 12,
    isFull: false,
  });

  useEffect(() => {
    let cancelled = false;

    fetch("/api/founding/seats", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setState({
          loading: false,
          seatsLeft: data.seatsLeft,
          totalSeats: data.totalSeats,
          isFull: !!data.isFull,
        });
      })
      .catch(() => {
        if (!cancelled) setState((s) => ({ ...s, loading: false }));
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <FoundingStatusContext.Provider value={state}>{children}</FoundingStatusContext.Provider>
  );
}

export function useFoundingStatus() {
  return useContext(FoundingStatusContext);
}

export function FoundingCTA({ className }) {
  const { isFull } = useFoundingStatus();
  // Optimistically link to /founding while we check — if seats actually
  // filled in the meantime, /founding itself redirects to /next.
  const label = isFull ? "Get First Access" : "Claim a Founding Seat";
  const href = isFull ? "/the-collection/next" : "/the-collection/founding";
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function FoundingCounter() {
  const { loading, seatsLeft, totalSeats, isFull } = useFoundingStatus();

  if (loading) {
    return <p className="pricing__note founding-counter">Checking seat availability…</p>;
  }
  if (isFull) {
    return <p className="pricing__note founding-counter">Founding seats are full.</p>;
  }
  return (
    <p className="pricing__note founding-counter">
      {seatsLeft} of {totalSeats} founding seats left
    </p>
  );
}

"use client";

import { useEffect, useState } from "react";

export type WpData<T> = { status: "loading" } | { status: "ready"; data: T } | { status: "error" };

export function useWpData<T>(load: () => Promise<T>): WpData<T> {
  const [state, setState] = useState<WpData<T>>({ status: "loading" });

  useEffect(() => {
    let isCurrent = true;
    load().then(
      (data) => {
        if (isCurrent) setState({ status: "ready", data });
      },
      () => {
        if (isCurrent) setState({ status: "error" });
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [load]);

  return state;
}

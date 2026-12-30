"use client";

import { useCallback, useEffect, useState } from "react";

export function useApiFetch<T>(
  path: string,
  api: (path: string, init?: RequestInit) => Promise<Response>
) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    api(path)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("Request failed"))))
      .then((d) => setData(d))
      .catch((e) => setError(e instanceof Error ? e.message : "Request failed"));
  }, [api, path, reload]);

  const refetch = useCallback(() => setReload((n) => n + 1), []);

  return { data, error, refetch };
}

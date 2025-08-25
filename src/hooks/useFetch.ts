import { useState, useCallback } from "react";

type RequestOptions = {
  method?: string;
  body?: unknown;
};

export function useFetch<T = unknown>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const request = useCallback(async (endpoint: string, { method = "GET", body = null }: RequestOptions = {}) => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("authToken");

    try {
      const res = await fetch(endpoint, {
        method,
        headers: token
          ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
          : { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : null,
      });

      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      if(method=='DELETE'){
        return null
      }
      const json = (await res.json()) as T;
      setData(json);
      return json; 
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, request };
}

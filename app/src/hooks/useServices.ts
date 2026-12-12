
import { useEffect, useState } from "react";

export function useServices() {
  const [servicesList, setServicesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getServices() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API__URL}/services`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setServicesList(await res.json());
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getServices();
  }, []);

  return { servicesList, loading, error };
}
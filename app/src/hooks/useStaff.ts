
import { useEffect, useState } from "react";


export function useStaff() {
  const [staffList, setStaffList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getServices() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API__URL}/stuff`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStaffList(await res.json());
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getServices();
  }, []);

  return { staffList, loading, error };
}
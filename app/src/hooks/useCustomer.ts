

import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../App";

export function useCustomers() {
  const [customerList, setCustomerList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {token, setToken} = useContext(tokenContext)

  useEffect(() => {
    async function getCustomers() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API__URL}/user/all`,{method: 'POST',
            headers: { 
                        'authorization': `Bearer ${token}`,
                        'content-type': 'application/json' },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setCustomerList(await res.json());
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getCustomers();
  }, []);

  return { customerList, loading, error };
}


import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../App";

export function useBookings() {
  const [bookingList, setBookingList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {token, setToken} = useContext(tokenContext)

  useEffect(() => {
    async function getBookings() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API__URL}/user/allBookings`,{
            method: 'POST',
            headers: { 
                        'authorization': `Bearer ${token}`,
                        'content-type': 'application/json' },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setBookingList(await res.json());
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getBookings();
  }, []);

  return { bookingList, loading, error };
}
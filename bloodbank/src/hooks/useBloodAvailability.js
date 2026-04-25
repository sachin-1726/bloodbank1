import { useState, useEffect } from "react";
import { bloodService } from "../api/bloodService";

export function useBloodAvailability(group = "") {
  const [stock, setStock]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await bloodService.getAvailability(group);
        setStock(res.data.stock);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch availability");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [group]);

  return { stock, loading, error };
} 
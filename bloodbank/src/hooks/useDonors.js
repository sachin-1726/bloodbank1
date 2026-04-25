import { useState, useEffect, useCallback } from "react";
import { donorService } from "../api/donorService";

export function useDonors(initialParams = {}) {
  const [donors, setDonors]   = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [params, setParams]   = useState(initialParams);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await donorService.getAll(params);
      setDonors(res.data.donors);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch donors");
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => { fetch(); }, [fetch]);

  return { donors, pagination, loading, error, setParams, refetch: fetch };
}
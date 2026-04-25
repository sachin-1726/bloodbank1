import { useState, useEffect, useCallback } from "react";
import { requestService } from "../api/requestService";

export function useRequests(initialParams = {}) {
  const [requests, setRequests] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [params, setParams]     = useState(initialParams);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await requestService.getAll(params);
      setRequests(res.data.requests);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch requests");
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => { fetch(); }, [fetch]);

  return { requests, pagination, loading, error, setParams, refetch: fetch };
}
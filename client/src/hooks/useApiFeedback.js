import { useCallback, useState } from "react";
import { getErrorMessage } from "../utils/errors";

export function useApiFeedback() {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const clearFeedback = useCallback(() => {
    setError(null);
    setSuccess("");
  }, []);

  const runApi = useCallback(async (request, options = {}) => {
    setLoading(true);
    setError(null);

    try {
      const result = await request();

      if (options.successMessage) {
        setSuccess(options.successMessage);
      }

      return result;
    } catch (requestError) {
      const message = getErrorMessage(requestError, options.fallbackMessage);
      setError(message);

      if (options.rethrow) {
        throw requestError;
      }

      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    error,
    success,
    loading,
    runApi,
    setError,
    setSuccess,
    clearFeedback,
  };
}

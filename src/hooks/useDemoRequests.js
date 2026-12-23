import { useCallback, useState } from 'react';
import { STORAGE_KEY, addRequest, createRequestRecord, parseRequests, serializeRequests } from '../lib/storage.js';

function readStored() {
  try {
    return parseRequests(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

/**
 * Demo appointment requests, stored only in the visitor's browser.
 * Nothing is sent to a server; there is no real booking behind this.
 */
export function useDemoRequests() {
  const [requests, setRequests] = useState(readStored);
  const [storageError, setStorageError] = useState(null);

  const saveRequest = useCallback((cleaned) => {
    const record = createRequestRecord(cleaned);
    setRequests((prev) => {
      const next = addRequest(prev, record);
      try {
        window.localStorage.setItem(STORAGE_KEY, serializeRequests(next));
        setStorageError(null);
      } catch {
        setStorageError('Your browser could not save this demo request locally, but the demo still completed.');
      }
      return next;
    });
    return record;
  }, []);

  const clearRequests = useCallback(() => {
    setRequests([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable — in-memory state is already cleared */
    }
  }, []);

  return { requests, saveRequest, clearRequests, storageError };
}

import React, { createContext, useState, useContext, useCallback, useRef } from 'react';

const DownloadContext = createContext();

export const useDownloads = () => useContext(DownloadContext);

export const DownloadProvider = ({ children }) => {
  const [downloads, setDownloads] = useState([]);
  const cancelControllers = useRef(new Map());

  const addDownload = useCallback((download, controller) => {
    // Prepend so the newest downloads appear at the top
    setDownloads((prev) => [download, ...prev]);
    if (controller) {
      cancelControllers.current.set(download.id, controller);
    }
  }, []);

  const updateDownload = useCallback((id, updates) => {
    setDownloads((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
    // Cleanup controller if download is finished
    if (updates.status === 'completed' || updates.status === 'failed' || updates.status === 'cancelled') {
      cancelControllers.current.delete(id);
    }
  }, []);

  const cancelDownload = useCallback((id) => {
    const controller = cancelControllers.current.get(id);
    if (controller) {
      controller.abort();
    }
    updateDownload(id, { status: 'cancelled', speed: '-', eta: '-' });
  }, []);

  const removeDownload = useCallback((id) => {
    setDownloads((prev) => prev.filter((d) => d.id !== id));
    cancelControllers.current.delete(id);
  }, []);

  const clearCompleted = useCallback(() => {
    // Removes only completed items
    setDownloads((prev) => prev.filter((d) => d.status !== 'completed'));
  }, []);

  const handleStatusChange = useCallback((id, newStatus) => {
    setDownloads((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
    );
  }, []);

  return (
    <DownloadContext.Provider
      value={{ downloads, addDownload, updateDownload, clearCompleted, handleStatusChange, cancelDownload, removeDownload }}
    >
      {children}
    </DownloadContext.Provider>
  );
};
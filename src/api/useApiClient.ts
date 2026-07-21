import { useAuthSafe as useAuth } from '../hooks/useAuthSafe';
import { useCallback } from "react";

// Obtenemos la URL base de forma dinámica
const getBaseUrl = () => {
  let url = import.meta.env.VITE_API_URL;
  
  if (!url && typeof window !== 'undefined') {
    url = `${window.location.origin}/api`;
  }
  
  if (!url) {
    url = '/api';
  }
  
  // Ensure the URL ends with /api if it's an absolute URL pointing to the app,
  // or if the user forgot it.
  if (url && typeof url === 'string') {
    // Remove trailing slash
    url = url.replace(/\/$/, '');
    
    // If it's just a domain (e.g. https://myapp.com) add /api
    if (url.startsWith('http') && !url.endsWith('/api') && !url.includes('/api/')) {
      url = `${url}/api`;
    }
  }
  
  return url;
};

const API_URL = getBaseUrl();

export function useApiClient() {
  const { getToken } = useAuth();
  
  const apiFetch = useCallback(
    async (path: string, options: RequestInit = {}) => {
      const token = await getToken();
      
      const headers: HeadersInit = {
        "Content-Type": "application/json",
        ...options.headers,
      };
      
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      
      // Aseguramos que el path empiece con /
      const normalizedPath = path.startsWith('/') ? path : `/${path}`;
      
      const res = await fetch(`${API_URL}${normalizedPath}`, { ...options, headers });
      
      if (!res.ok) {
        const error = await res.json().catch(() => ({ error: "Error desconocido" }));
        throw new Error(error.error || "Error en la petición");
      }
      
      return res.json();
    },
    [getToken]
  );

  return {
    get: (url: string) => apiFetch(url),
    post: (url: string, data: any) => apiFetch(url, { method: 'POST', body: JSON.stringify(data) }),
    put: (url: string, data: any) => apiFetch(url, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (url: string) => apiFetch(url, { method: 'DELETE' })
  };
}

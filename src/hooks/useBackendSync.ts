import { useEffect, useState } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';

export function useBackendSync() {
  const { getToken, isSignedIn, isLoaded, userId } = useAuth();
  const { user } = useUser();
  const [backendUser, setBackendUser] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSynced, setIsSynced] = useState(!!localStorage.getItem('jwt_token'));

  useEffect(() => {
    const syncUser = async () => {
      if (isLoaded && isSignedIn) {
        setIsSyncing(true);
        try {
          const token = await getToken();
          
          // Utilizamos variable de entorno para la URL de la API (o localhost por defecto)
          const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3030';
          console.log('Sincronizando con backend...', { userId, token, apiUrl });
          const response = await fetch(`${apiUrl}/api/auth/sync`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` // Aquí enviamos el token de Clerk
            },
            // Enviamos toda la información del usuario por si el backend la necesita para crearlo
            body: JSON.stringify({ 
              clerkId: userId,
              name: user?.fullName || user?.firstName || 'Usuario',
              email: user?.primaryEmailAddress?.emailAddress,
              profilePicUrl: user?.imageUrl
            })
          });

          if (response.ok) {
            const data = await response.json();
            setBackendUser(data.user); // Guardamos la info de tu DB (foto, nombre, etc)
            
            // Guardamos el JWT propio generado por tu backend en localStorage
            if (data.token) {
              localStorage.setItem('backend_token', data.token);
              // Guardamos también como jwt_token para mantener compatibilidad con el código viejo
              localStorage.setItem('jwt_token', data.token); 
              localStorage.setItem('user_name', user?.fullName || user?.firstName || 'Usuario');
              localStorage.setItem('user_email', user?.primaryEmailAddress?.emailAddress || '');
              setIsSynced(true);
              window.dispatchEvent(new Event('auth_updated')); // Avisamos al resto de la app
            }
          }
        } catch (error) {
          console.error('Error de red sincronizando con el backend:', error);
        } finally {
          setIsSyncing(false);
        }
      } else if (isLoaded && !isSignedIn) {
        setBackendUser(null);
        setIsSynced(false);
        localStorage.removeItem('backend_token'); // Limpiamos el token al cerrar sesión
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_name');
        localStorage.removeItem('user_email');
        window.dispatchEvent(new Event('auth_updated'));
      }
    };
    syncUser();
  }, [isLoaded, isSignedIn, getToken]);

  return { backendUser, isSyncing, isSynced };
}
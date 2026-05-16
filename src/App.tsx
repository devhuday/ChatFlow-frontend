import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BotManagement from './pages/BotManagement';
import ChatInterface from './pages/ChatInterface';
import { useAuth, AuthenticateWithRedirectCallback } from '@clerk/clerk-react';
import { useBots } from './hooks/useBots';
import { useBackendSync } from './hooks/useBackendSync';
import LandingPage from './pages/LandingPage';
export default function App() {
  const { isLoaded, isSignedIn: isAuthenticated, signOut: logout } = useAuth();
  const location = useLocation();
  const activeTab = location.pathname.split('/')[2] || 'dashboard';
  
  // Sincronizamos con el backend cuando el usuario inicia sesión
  const { backendUser, isSyncing } = useBackendSync();
  // Solo activamos useBots si el usuario está autenticado Y ya tenemos los datos del backend (sincronización completa)
  const { bots, addBot, updateBot, deleteBot } = useBots((isAuthenticated && backendUser) ? true : false, logout as any);
  
  // Evitamos renderizar hasta que Clerk y tu Base de Datos estén listos
  if (!isLoaded || isSyncing) {
    return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div></div>;
  }

  return (
    <>
      <Routes>
        < Route path="/" element={<LandingPage />} 
        />
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/sso-callback" 
          element={<AuthenticateWithRedirectCallback />} 
        />
        <Route 
          path="/dashboard/*" 
          element={
            isAuthenticated ? (
              // Le pasamos tu backendUser al Layout para que muestre la foto y el nombre
              <Layout activeTab={activeTab} onLogout={logout} user={backendUser}>
                <Routes>
                <Route path="" element={<Dashboard bots={bots} />} />
                  <Route path="bots" element={<BotManagement bots={bots} onAddBot={addBot} onUpdateBot={updateBot} onDeleteBot={deleteBot} />} />
                  <Route path="chats" element={<ChatInterface bots={bots} />} />
                  <Route path="integrations" element={
                    <div className="flex flex-col items-center justify-center h-full text-zinc-400"><div className="text-6xl mb-4">⚙️</div><h3 className="text-xl font-bold text-zinc-900">Sección en Construcción</h3><p className="max-w-xs text-center text-sm mt-2">Estamos trabajando para habilitar la configuración de webhooks y tokens externos en la próxima versión.</p></div>
                  } />
                  <Route path="settings" element={
                    <div className="flex flex-col items-center justify-center h-full text-zinc-400"><div className="text-6xl mb-4">⚙️</div><h3 className="text-xl font-bold text-zinc-900">Sección en Construcción</h3><p className="max-w-xs text-center text-sm mt-2">Estamos trabajando para habilitar la configuración de webhooks y tokens externos en la próxima versión.</p></div>
                  } />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        {/* Ruta comodín: si la URL no coincide con ninguna, te lleva al dashboard o al login */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </>
  );
}

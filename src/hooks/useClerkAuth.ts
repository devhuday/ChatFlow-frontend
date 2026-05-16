import { useState } from 'react';
import { useSignIn, useSignUp } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';

export function useClerkAuth() {
  const { isLoaded: isSignInLoaded, signIn, setActive: setSignInActive } = useSignIn();
  const { isLoaded: isSignUpLoaded, signUp, setActive: setSignUpActive } = useSignUp();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const submitAuth = async (isLogin: boolean, email: string, password: string, name?: string) => {
    if (!isSignInLoaded || !isSignUpLoaded || !signIn || !signUp) return;
    setIsLoading(true);
    
    try {
      if (isLogin) {
        const result = await signIn.create({ identifier: email, password });
        if (result.status === 'complete') {
          await setSignInActive({ session: result.createdSessionId });
          navigate('/dashboard');
        } else {
          throw new Error('El inicio de sesión requiere pasos adicionales.');
        }
      } else {
        // Separamos el nombre completo para Clerk
        const nameParts = name ? name.trim().split(' ') : [];
        const firstName = nameParts[0] || 'Usuario';
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : undefined;

        const result = await signUp.create({ emailAddress: email, password, firstName, lastName });
        if (result.status === 'complete') {
          await setSignUpActive({ session: result.createdSessionId });
          navigate('/dashboard');
        } else {
          throw new Error('Verificación requerida. Desactiva la verificación de correo en tu Dashboard de Clerk.');
        }
      }
    } catch (error) {
      throw error; // Lo enviamos a Login.tsx para que te muestre el mensaje de error visual
    } finally {
      setIsLoading(false); // Liberamos el botón siempre, incluso si hay error
    }
  };

  const authenticateWithOAuth = (strategy: 'oauth_google' | 'oauth_apple' | 'oauth_facebook') => {
    if (!isSignInLoaded || !signIn) return;
    signIn.authenticateWithRedirect({
      strategy,
      redirectUrl: '/sso-callback',
      redirectUrlComplete: '/dashboard',
    });
  };

  return {
    submitAuth,
    authenticateWithOAuth,
    isLoading: isLoading || !isSignInLoaded || !isSignUpLoaded,
  };
}
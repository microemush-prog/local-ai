import React, { useEffect } from 'react';
import { JarvisIcon } from './icons/JarvisIcon';

interface LoginViewProps {
  onLoginSuccess: (response: any) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  useEffect(() => {
    if ((window as any).google?.accounts?.id) {
      (window as any).google.accounts.id.initialize({
        // IMPORTANT: This must be replaced with your actual Google Client ID from Google Cloud Console.
        client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: onLoginSuccess,
        // Add this line to disable FedCM to avoid "NotAllowedError".
        // This is a common workaround for environments where FedCM is not fully enabled or supported.
        use_fedcm_for_prompt: false,
      });
      (window as any).google.accounts.id.renderButton(
        document.getElementById('googleSignInButton'),
        { theme: 'outline', size: 'large', type: 'standard', text: 'signin_with', logo_alignment: 'left' }
      );
       (window as any).google.accounts.id.prompt(); // Also display the One Tap prompt
    } else {
        console.error("Google Identity Services script not loaded.");
    }
  }, [onLoginSuccess]);

  return (
    <div className="flex items-center justify-center h-screen w-screen bg-gray-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/90 to-black/80"></div>
      <div className="text-center z-10 p-8 bg-gray-800/50 rounded-2xl shadow-2xl backdrop-blur-lg border border-gray-700/50 max-w-md mx-auto">
        <JarvisIcon className="h-20 w-20 text-[rgb(var(--accent-color))] mx-auto mb-6" />
        <h1 className="text-4xl font-bold tracking-wider mb-2">Local Jarvis</h1>
        <p className="text-gray-400 mb-8">Your local AI assistant. Sign in with Google to continue.</p>
        <div id="googleSignInButton" className="flex justify-center"></div>
      </div>
    </div>
  );
};

export default LoginView;
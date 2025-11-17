import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { ResetPasswordForm } from './ResetPasswordForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultView?: 'login' | 'signup';
}

export function AuthModal({ isOpen, onClose, defaultView = 'login' }: AuthModalProps) {
  const [view, setView] = useState<'login' | 'signup' | 'reset'>(defaultView);

  const handleSuccess = () => {
    onClose();
    setView('login');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogTitle className="sr-only">
          {view === 'login' ? 'Sign In' : view === 'signup' ? 'Sign Up' : 'Reset Password'}
        </DialogTitle>
        {view === 'login' && (
          <LoginForm
            onToggleForm={() => setView('signup')}
            onForgotPassword={() => setView('reset')}
            onSuccess={handleSuccess}
          />
        )}
        {view === 'signup' && (
          <SignupForm
            onToggleForm={() => setView('login')}
            onSuccess={handleSuccess}
          />
        )}
        {view === 'reset' && (
          <ResetPasswordForm onBack={() => setView('login')} />
        )}
      </DialogContent>
    </Dialog>
  );
}

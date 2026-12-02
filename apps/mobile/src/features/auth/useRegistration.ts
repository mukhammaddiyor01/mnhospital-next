import { useState } from 'react';
import { openRegistrationPage } from './registrationBrowser';

export function useRegistration() {
  const [opening, setOpening] = useState(false);
  const [failed, setFailed] = useState(false);

  const open = async () => {
    if (opening) return;
    setOpening(true);
    setFailed(false);
    try {
      await openRegistrationPage();
    } catch {
      setFailed(true);
    } finally {
      setOpening(false);
    }
  };

  return { opening, failed, open };
}

import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Body, Button } from '../../ui/components';
import { failureOf, useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { startConversation } from './recordsApi';

export function MessageDoctor({ doctorId }: { doctorId: string }) {
  const { t } = useMobileLocalization();
  const { patientId, controller } = useSession();
  const [failed, setFailed] = useState(false);
  const lock = useRef(false);
  const currentPatient = useRef(patientId);
  const mounted = useRef(false);
  currentPatient.current = patientId;
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  const open = async () => {
    if (!patientId) return router.navigate('/my-page');
    if (lock.current) return;
    const owner = patientId;
    lock.current = true;
    setFailed(false);
    try {
      const conversation = await startConversation(await controller.accessTokenFor(owner), doctorId);
      if (mounted.current && currentPatient.current === owner) router.push(`/messages/${conversation.id}`);
    } catch (cause) {
      if (failureOf(cause) === 'rejected') void controller.expireIfPatient(owner);
      else if (mounted.current && currentPatient.current === owner) setFailed(true);
    }
    lock.current = false;
  };
  return (
    <>
      <Button secondary label={t('records.messageDoctor')} onPress={open} />
      {failed && <Body>{t('common.unavailable')}</Body>}
    </>
  );
}

import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Button, Body } from '../../ui/components';
import { failureOf, useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { usePrivate } from '../records/usePrivate';
import { fetchMine, setFollow, toggleLike } from './socialApi';
import type { SocialKind } from './socialModel';

function Buttons({ kind, id }: { kind: SocialKind; id: string }) {
  const { t } = useMobileLocalization();
  const { controller, patientId } = useSession();
  const { data, failed, reload } = usePrivate((token, signal) => fetchMine(token, kind, id, signal), `${kind}:${id}`);
  const [broken, setBroken] = useState(false);
  const lock = useRef(false);
  // The server's state is read back after every change.
  const act = async (change: (token: string) => Promise<void>) => {
    if (lock.current || !patientId) return;
    const owner = patientId;
    lock.current = true;
    setBroken(false);
    try {
      await change(await controller.accessTokenFor(owner));
    } catch (cause) {
      if (failureOf(cause) === 'rejected') void controller.expireIfPatient(owner);
      else setBroken(true);
    }
    lock.current = false;
    reload();
  };
  if (!data) return failed ? <Button secondary label={t('common.retry')} onPress={reload} /> : null;
  return (
    <>
      <Button secondary label={t(data.liked ? 'social.liked' : 'social.like')} onPress={() => act((token) => toggleLike(token, kind, id))} />
      {kind === 'doctor' && (
        <Button secondary label={t(data.following ? 'social.following' : 'social.follow')}
          onPress={() => act((token) => setFollow(token, id, !data.following))} />
      )}
      {broken && <Body>{t('common.unavailable')}</Body>}
    </>
  );
}

export function LikeFollow({ kind, id }: { kind: SocialKind; id: string }) {
  const { t } = useMobileLocalization();
  const { patientId, restoring } = useSession();
  if (restoring) return null;
  if (!patientId) return <Button secondary label={t('social.like')} onPress={() => router.navigate('/my-page')} />;
  return <Buttons key={`${patientId}:${id}`} kind={kind} id={id} />;
}

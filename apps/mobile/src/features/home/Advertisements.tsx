import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Body, Photo } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { fetchAdvertisements } from '../catalog/catalogApi';
import type { Advertisement } from '../catalog/catalogModel';

// The website's side rails become cards at the end of Home. Absent when empty or unavailable.
export function Advertisements() {
  const theme = useTheme();
  const [ads, setAds] = useState<Advertisement[]>([]);
  useEffect(() => {
    const abort = new AbortController();
    fetchAdvertisements(abort.signal)
      .then((result) => { if (!abort.signal.aborted) setAds(result); })
      .catch(() => {});
    return () => abort.abort();
  }, []);
  return (
    <>
      {ads.map((ad) => (
        <Pressable
          accessibilityRole={ad.link ? 'link' : 'summary'}
          disabled={!ad.link}
          key={ad.id}
          onPress={() => { Linking.openURL(ad.link!).catch(() => {}); }}
        >
          <GlassSurface style={styles.card}>
            {ad.image && <Photo uri={ad.image} name={ad.title} variant="hero" />}
            <Text style={[styles.title, { color: theme.navy }]}>{ad.title}</Text>
            {ad.body && <Body>{ad.body}</Body>}
          </GlassSurface>
        </Pressable>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.sm, gap: spacing.sm },
  title: { fontSize: type.heading, fontWeight: '700' },
});

import { StyleSheet } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { Badge, Body, Title } from './components';
import { GlassSurface } from './glass';

// The website opens every catalog page with this block.
export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <GlassSurface style={styles.hero}>
      <Badge>{eyebrow}</Badge>
      <Title>{title}</Title>
      <Body muted>{intro}</Body>
    </GlassSurface>
  );
}

const styles = StyleSheet.create({ hero: { padding: spacing.md, gap: spacing.sm } });

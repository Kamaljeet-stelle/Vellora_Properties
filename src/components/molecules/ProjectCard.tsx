import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Project } from '../../types';
import { radius, spacing, useAppTheme } from '../../theme';
import { AppText, Badge, PropertyImage } from '../atoms';
import { FavoriteButton } from './FavoriteButton';
import { LocationLine, Price } from './PropertySpecs';

type ProjectCardProps = {
  project: Project;
  width?: number;
  saved?: boolean;
  onToggleSave?: (id: string) => void;
  onPress?: (project: Project) => void;
  showListed?: boolean;
};

export const ProjectCard = memo(function ProjectCardBase({
  project,
  width,
  saved = false,
  onToggleSave,
  onPress,
  showListed = false,
}: ProjectCardProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={() => onPress?.(project)}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        width ? { width } : null,
      ]}
    >
      <View>
        <PropertyImage
          uri={project.image}
          style={[styles.image, width ? styles.imageSmall : styles.imageLarge]}
        />
        <Badge label="Off-Plan" tone="verified" style={styles.badge} />
        {onToggleSave ? (
          <FavoriteButton
            active={saved}
            onPress={() => onToggleSave(project.id)}
            size={30}
            style={styles.heart}
          />
        ) : null}
      </View>
      <View style={styles.body}>
        <AppText variant="caption" muted>
          {project.developer}
        </AppText>
        <AppText variant="cardTitle" style={styles.name}>
          {project.name}
        </AppText>
        <LocationLine text={project.location} />
        <View style={styles.facts}>
          <Fact label="Handover" value={project.handover} />
          <Fact label="Plan" value={project.paymentPlan} />
        </View>
        <View style={styles.footer}>
          <Price value={project.startingPrice} prefix="FROM" compact />
          {showListed && project.listedCount ? (
            <Badge
              label={`${project.listedCount} Listed`}
              tone="muted"
              size="md"
            />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
});

function Fact({ label, value }: { label: string; value: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.fact, { backgroundColor: colors.primarySoft }]}>
      <AppText variant="caption" muted>
        {label}
      </AppText>
      <AppText variant="label" color={colors.primary}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  image: { width: '100%' },
  imageSmall: { height: 140 },
  imageLarge: { height: 200 },
  badge: { position: 'absolute', top: 10, left: 10 },
  heart: { position: 'absolute', top: 8, right: 8 },
  body: { padding: spacing.sm, gap: 4 },
  name: { fontSize: 18 },
  facts: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  fact: {
    minWidth: 92,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

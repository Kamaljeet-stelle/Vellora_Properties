import { Building2, Trash2 } from 'lucide-react-native';
import { memo } from 'react';
import { View } from 'react-native';
import { AppButton, AppText, StatusPill, PropertyImage } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AgentProject } from '../../../types';
import { projectMeta } from '../data';
import { styles } from './AgentProjectCard.styles';

type AgentProjectCardProps = {
  project: AgentProject;
  busy: boolean;
  onEdit: (project: AgentProject) => void;
  onView: (project: AgentProject) => void;
  onDelete: (project: AgentProject) => void;
};

/** One row of "My projects" (website account/agent/projects/Index). */
export const AgentProjectCard = memo(function AgentProjectCardBase({
  project,
  busy,
  onEdit,
  onView,
  onDelete,
}: AgentProjectCardProps) {
  const { colors } = useAppTheme();
  const meta = projectMeta(project);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.top}>
        {project.cover ? (
          <PropertyImage uri={project.cover} style={styles.cover} />
        ) : (
          <View style={[styles.cover, { backgroundColor: colors.primarySoft }]}>
            <Building2 size={26} color={colors.primary} />
          </View>
        )}
        <View style={styles.info}>
          <AppText variant="cardTitle" numberOfLines={2}>
            {project.name}
          </AppText>
          {meta ? (
            <AppText variant="caption" muted numberOfLines={2}>
              {meta}
            </AppText>
          ) : null}
          <View style={styles.tags}>
            {project.statusLabel ? (
              <StatusPill
                status={{ value: 'project', label: project.statusLabel }}
              />
            ) : null}
            {project.isActive ? (
              <StatusPill status={{ value: 'active', label: 'On New Projects' }} />
            ) : (
              <StatusPill status={{ value: 'draft', label: 'Hidden' }} />
            )}
            {project.isFeatured ? (
              <StatusPill status={{ value: 'new', label: 'Featured card' }} />
            ) : null}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <AppButton
          title="Edit"
          size="sm"
          fullWidth={false}
          disabled={busy}
          onPress={() => onEdit(project)}
        />
        {project.href ? (
          <AppButton
            title="View"
            variant="light"
            size="sm"
            fullWidth={false}
            disabled={busy}
            onPress={() => onView(project)}
          />
        ) : null}
        <AppButton
          title="Delete"
          icon={Trash2}
          variant="ghost"
          size="sm"
          fullWidth={false}
          disabled={busy}
          onPress={() => onDelete(project)}
        />
      </View>
    </View>
  );
});

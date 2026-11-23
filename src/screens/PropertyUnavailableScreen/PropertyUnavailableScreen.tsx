import { House } from 'lucide-react-native';
import { EmptyState, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { styles } from './styles';

type Props = RootStackScreenProps<'PropertyUnavailable'>;

export function PropertyUnavailableScreen({ navigation }: Props) {
  return (
    <ScreenLayout title="Property" contentStyle={styles.content}>
      <EmptyState
        icon={House}
        title="This property is no longer available"
        message="It may have been sold or removed by the agent."
        actionLabel="Browse Similar Properties"
        onAction={() => navigation.navigate('Listings')}
      />
    </ScreenLayout>
  );
}

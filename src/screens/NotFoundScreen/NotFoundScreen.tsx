import { FileQuestion } from 'lucide-react-native';
import { EmptyState, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { styles } from './styles';

type Props = RootStackScreenProps<'NotFound'>;

export function NotFoundScreen({ navigation }: Props) {
  return (
    <ScreenLayout title="Properties" contentStyle={styles.content}>
      <EmptyState
        icon={FileQuestion}
        title="Page not found"
        message="This screen does not exist."
        actionLabel="Go home"
        onAction={() => navigation.navigate('MainTabs', { screen: 'Home' })}
      />
    </ScreenLayout>
  );
}

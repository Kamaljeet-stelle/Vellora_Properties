import { FileSearch } from 'lucide-react-native';
import { View } from 'react-native';
import { AppButton, AppText, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import { styles } from './styles';

type Props = RootStackScreenProps<'SellSuccess'>;

export function SellSuccessScreen({ navigation, route }: Props) {
  const { colors } = useAppTheme();
  const { reference } = route.params;

  return (
    <ScreenLayout
      onBack={() => navigation.navigate('MainTabs', { screen: 'Sell' })}
    >
      <View style={styles.content}>
        <View style={[styles.halo, { backgroundColor: colors.primarySoft }]}>
          <View style={[styles.inner, { backgroundColor: colors.surface }]}>
            <FileSearch size={56} color={colors.primary} strokeWidth={1.3} />
          </View>
        </View>
        <AppText variant="cardTitle" center style={styles.title}>
          Listing submitted
        </AppText>
        <AppText variant="caption" muted center style={styles.message}>
          Reference{' '}
          <AppText
            variant="caption"
            color={colors.textPrimary}
            style={styles.reference}
          >
            {reference}
          </AppText>{' '}
          is now under review. We will notify you when it changes.
        </AppText>
        <View style={styles.actions}>
          <AppButton
            title="View my listings"
            variant="light"
            size="sm"
            fullWidth={false}
            style={styles.action}
            onPress={() => navigation.replace('MyListings')}
          />
          <AppButton
            title="Post another property"
            size="sm"
            fullWidth={false}
            style={styles.action}
            onPress={() => navigation.replace('SellFlow')}
          />
        </View>
      </View>
    </ScreenLayout>
  );
}

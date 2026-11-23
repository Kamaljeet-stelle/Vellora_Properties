import { ScrollView } from 'react-native';
import { AppText, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { LEGAL_CONTENT } from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'Legal'>;

export function LegalScreen({ route }: Props) {
  const content = LEGAL_CONTENT[route.params.kind];
  return (
    <ScreenLayout title={content.title}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="bodyMedium" style={styles.heading}>
          {content.heading}
        </AppText>
        {content.paragraphs.map(paragraph => (
          <AppText key={paragraph} muted style={styles.paragraph}>
            {paragraph}
          </AppText>
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}

import { useMemo } from 'react';
import { ScrollView } from 'react-native';
import { AppText, ScreenLayout } from '../../components';
import { PAGE_SLUGS } from '../../constants/apiConstants';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchPageService } from '../../services/content.services';
import { LEGAL_CONTENT, type LegalContent } from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'Legal'>;

/** CMS page (GET /pages/{slug}); bundled copy while loading or offline. */
export function LegalScreen({ route }: Props) {
  const { kind } = route.params;
  const { data: page } = useAsyncData(
    () => fetchPageService(PAGE_SLUGS[kind]),
    kind,
  );
  const content = useMemo<LegalContent>(() => {
    const fallback = LEGAL_CONTENT[kind];
    if (!page?.paragraphs.length) {
      return fallback;
    }
    return {
      title: fallback.title,
      heading: page.title,
      paragraphs: page.paragraphs,
    };
  }, [kind, page]);

  return (
    <ScreenLayout title={content.title}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="bodyMedium" style={styles.heading}>
          {content.heading}
        </AppText>
        {page?.updatedAt ? (
          <AppText variant="caption" muted style={styles.paragraph}>
            Updated {page.updatedAt}
          </AppText>
        ) : null}
        {content.paragraphs.map((paragraph, index) => (
          <AppText key={`${index}-${paragraph}`} muted style={styles.paragraph}>
            {paragraph}
          </AppText>
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}

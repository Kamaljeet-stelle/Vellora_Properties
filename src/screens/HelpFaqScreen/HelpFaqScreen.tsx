import { Mail } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  FlatList,
  LayoutAnimation,
  Linking,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppButton,
  EmptyState,
  ScreenLayout,
  appAlert,
} from '../../components';
import { SUPPORT_EMAIL } from '../../constants/appConstants';
import { mockFaqs } from '../../services/mock';
import type { Faq } from '../../types';
import { FaqItem } from './components';
import { styles } from './styles';

function Separator() {
  return <View style={styles.separator} />;
}

export function HelpFaqScreen() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = useCallback((id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenId(current => (current === id ? null : id));
  }, []);

  const emailSupport = () => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() =>
      appAlert('Unable to open email', `Write to us at ${SUPPORT_EMAIL}`),
    );
  };

  const renderItem = useCallback<ListRenderItem<Faq>>(
    ({ item }) => (
      <FaqItem faq={item} open={item.id === openId} onToggle={toggle} />
    ),
    [openId, toggle],
  );

  return (
    <ScreenLayout title="Help & FAQs">
      <FlatList
        data={mockFaqs}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        extraData={openId}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState title="No FAQs yet" />}
        ListFooterComponent={
          <AppButton
            title="Email support"
            icon={Mail}
            variant="secondary"
            onPress={emailSupport}
            style={styles.footer}
          />
        }
      />
    </ScreenLayout>
  );
}

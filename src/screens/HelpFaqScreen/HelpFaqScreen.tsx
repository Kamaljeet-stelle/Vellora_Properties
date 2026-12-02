import { Mail } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  FlatList,
  LayoutAnimation,
  View,
  type ListRenderItem,
} from 'react-native';
import { AppButton, EmptyState, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { mockFaqs } from '../../services/mock';
import type { Faq } from '../../types';
import { FaqItem } from './components';
import { styles } from './styles';

function Separator() {
  return <View style={styles.separator} />;
}

type Props = RootStackScreenProps<'HelpFaq'>;

export function HelpFaqScreen({ navigation }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = useCallback((id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenId(current => (current === id ? null : id));
  }, []);

  // In-app form: works without a mail app set up on the device.
  const contactSupport = () => navigation.navigate('ContactSupport');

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
            title="Contact support"
            icon={Mail}
            variant="secondary"
            onPress={contactSupport}
            style={styles.footer}
          />
        }
      />
    </ScreenLayout>
  );
}

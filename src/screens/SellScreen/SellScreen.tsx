import { Image, ScrollView, View } from 'react-native';
import { AppButton, AppText, IconTile, ScreenLayout } from '../../components';
import type { TabScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import { remoteImages } from '../../theme';
import { SELL_BENEFITS } from './data';
import { styles } from './styles';

type Props = TabScreenProps<'Sell'>;

export function SellScreen({ navigation }: Props) {
  const isSignedIn = useAppSelector(state => !!state.auth.token);

  return (
    <ScreenLayout title="Sell Your Property" leading="none">
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Image source={{ uri: remoteImages.sellHero }} style={styles.hero} />
        <AppText variant="headerTitle" style={styles.heading}>
          Reach Serious Buyers Across The UAE
        </AppText>
        <View style={styles.benefits}>
          {SELL_BENEFITS.map(item => (
            <View key={item.key} style={styles.benefit}>
              <IconTile icon={item.icon} size={36} />
              <View style={styles.benefitText}>
                <AppText variant="cardTitle">{item.title}</AppText>
                <AppText variant="caption" muted>
                  {item.caption}
                </AppText>
              </View>
            </View>
          ))}
        </View>
        <View style={styles.actions}>
          {isSignedIn ? (
            <>
              <AppButton
                title="Start listing"
                onPress={() => navigation.navigate('SellFlow')}
              />
              <AppButton
                title="My listings"
                variant="ghost"
                onPress={() => navigation.navigate('MyListings')}
              />
            </>
          ) : (
            <AppButton
              title="Sign in to start"
              onPress={() => navigation.navigate('Welcome')}
            />
          )}
        </View>
      </ScrollView>
    </ScreenLayout>
  );
}

import { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  View,
  useWindowDimensions,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton, AppText } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppDispatch } from '../../store/hooks';
import { completeOnboarding } from '../../store/slices/appSlice';
import { colors as brand } from '../../theme';
import { OnboardingSlide, OutlineLightButton, PagerDots } from './components';
import {
  FOOTER_HEIGHT,
  ONBOARDING_SLIDES,
  type OnboardingSlideData,
} from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<OnboardingSlideData>>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === ONBOARDING_SLIDES.length - 1;
  const bottomInset = Math.max(insets.bottom, 16);

  const finish = useCallback(
    (next?: 'Welcome' | 'SignIn') => {
      dispatch(completeOnboarding());
      navigation.reset(
        next
          ? { index: 1, routes: [{ name: 'MainTabs' }, { name: next }] }
          : { index: 0, routes: [{ name: 'MainTabs' }] },
      );
    },
    [dispatch, navigation],
  );

  const onNext = () => {
    if (isLast) {
      finish('Welcome');
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    setIndex(index + 1);
  };

  const onMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<OnboardingSlideData>) => (
      <OnboardingSlide
        slide={item}
        width={width}
        bottomSpace={FOOTER_HEIGHT + bottomInset}
      />
    ),
    [width, bottomInset],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<OnboardingSlideData> | null | undefined, i: number) => ({
      length: width,
      offset: width * i,
      index: i,
    }),
    [width],
  );

  return (
    <View style={styles.screen}>
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={item => item.key}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumEnd}
      />

      <Pressable
        accessibilityRole="button"
        hitSlop={10}
        onPress={() => finish()}
        style={[styles.skip, { top: insets.top + 8 }]}
      >
        <AppText variant="tiny" color={brand.primary}>
          Skip
        </AppText>
      </Pressable>

      <View style={[styles.footer, { paddingBottom: bottomInset }]}>
        <View style={styles.dots}>
          <PagerDots count={ONBOARDING_SLIDES.length} index={index} />
        </View>
        <AppButton title={isLast ? 'Get started' : 'Next'} onPress={onNext} />
        <OutlineLightButton
          title="I already have an account"
          onPress={() => finish('SignIn')}
        />
      </View>
    </View>
  );
}

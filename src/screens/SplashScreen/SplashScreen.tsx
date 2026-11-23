import { useEffect } from 'react';
import { ImageBackground, View } from 'react-native';
import { Logo } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import { colors as brand, remoteImages } from '../../theme';
import { GradientOverlay, type GradientStop } from '../../components';
import { styles } from './styles';

type Props = RootStackScreenProps<'Splash'>;

const SPLASH_DURATION_MS = 1500;

const TOP_FADE: GradientStop[] = [
  { offset: 0, color: brand.white, opacity: 0.95 },
  { offset: 0.35, color: brand.white, opacity: 0.6 },
  { offset: 0.65, color: brand.white, opacity: 0 },
];

export function SplashScreen({ navigation }: Props) {
  const hasOnboarded = useAppSelector(state => state.app.hasOnboarded);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace(hasOnboarded ? 'MainTabs' : 'Onboarding');
    }, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [hasOnboarded, navigation]);

  return (
    <ImageBackground
      source={{ uri: remoteImages.splash }}
      style={styles.screen}
      resizeMode="cover"
    >
      <GradientOverlay stops={TOP_FADE} />
      <View style={styles.logoWrap}>
        <Logo style={styles.logo} />
      </View>
    </ImageBackground>
  );
}

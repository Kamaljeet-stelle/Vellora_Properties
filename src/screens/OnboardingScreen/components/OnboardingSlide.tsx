import { memo } from 'react';
import { ImageBackground, View } from 'react-native';
import { AppText } from '../../../components';
import { colors as brand } from '../../../theme';
import { GradientOverlay, type GradientStop } from '../../../components';
import type { OnboardingSlideData } from '../data';
import { styles } from './OnboardingSlide.styles';

const BOTTOM_SHADE: GradientStop[] = [
  { offset: 0.3, color: brand.ink, opacity: 0 },
  { offset: 0.6, color: brand.ink, opacity: 0.6 },
  { offset: 1, color: brand.primaryDark, opacity: 0.97 },
];

type OnboardingSlideProps = {
  slide: OnboardingSlideData;
  width: number;
  /** Bottom padding so the copy sits above the fixed footer. */
  bottomSpace: number;
};

export const OnboardingSlide = memo(function OnboardingSlideBase({
  slide,
  width,
  bottomSpace,
}: OnboardingSlideProps) {
  return (
    <ImageBackground
      source={{ uri: slide.image }}
      style={[styles.slide, { width }]}
      resizeMode="cover"
    >
      <GradientOverlay stops={BOTTOM_SHADE} />
      <View style={[styles.content, { paddingBottom: bottomSpace }]}>
        <AppText variant="display" color={brand.white}>
          {slide.title.map(part => (
            <AppText
              key={part.text}
              variant="display"
              color={part.highlight ? brand.sand : brand.white}
            >
              {part.text}
            </AppText>
          ))}
        </AppText>
        <AppText color={brand.sand} style={styles.subtitle}>
          {slide.subtitle}
        </AppText>
      </View>
    </ImageBackground>
  );
});

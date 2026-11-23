import { AppText } from '../atoms';
import { useAppTheme } from '../../theme';

type HighlightTitleProps = { text: string; highlight: string };

/** Display title with a trailing word group in the brand colour. */
export function HighlightTitle({ text, highlight }: HighlightTitleProps) {
  const { colors } = useAppTheme();
  return (
    <AppText variant="display" center>
      {text}
      <AppText variant="display" color={colors.primary}>
        {highlight}
      </AppText>
    </AppText>
  );
}

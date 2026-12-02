import { Ellipsis } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Pressable, ScrollView } from 'react-native';
import { AppButton, ScreenLayout, appAlert, showToast } from '../../components';
import { SELL_STEPS } from '../../constants/appConstants';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchSellLocationsService } from '../../services/listing.services';
import { useAppTheme } from '../../theme';
import {
  SellProgress,
  StepAmenities,
  StepContact,
  StepDetails,
  StepLocation,
  StepPhotos,
  StepReview,
  StepType,
} from './components';
import { OptionSheet } from '../../components';
import {
  PICKER_TITLES,
  REVIEW_STEP,
  TOTAL_STEPS,
  communityOptions,
  pickerOptions,
  pickerPatch,
  pickerValue,
  type PickerKind,
} from './data';
import { usePhotoPicker } from './hooks/usePhotoPicker';
import { useSellDraft } from './hooks/useSellDraft';
import { useSubmitListing } from './hooks/useSubmitListing';
import { styles } from './styles';

type Props = RootStackScreenProps<'SellFlow'>;

export function SellFlowScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const {
    draft,
    patch,
    step,
    canContinue,
    errors,
    revealErrors,
    next,
    back,
    editStep,
  } = useSellDraft();
  const { submit, submitting } = useSubmitListing();
  const { data: locations } = useAsyncData(fetchSellLocationsService);
  const [picker, setPicker] = useState<PickerKind | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const setPhotos = useCallback(
    (photos: string[]) => patch({ photos }),
    [patch],
  );
  const { addPhotos, removePhoto } = usePhotoPicker(draft.photos, setPhotos);
  const communities = useMemo(
    () => communityOptions(locations ?? []),
    [locations],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [step]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (step > 1) {
        back();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [step, back]);

  const confirmDiscard = useCallback(() => {
    appAlert(
      'Discard listing?',
      'Your progress on this listing will be lost.',
      [
        { text: 'Keep editing', style: 'cancel' },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ],
    );
  }, [navigation]);

  const openMenu = useCallback(() => {
    appAlert('Listing options', undefined, [
      {
        text: 'Save draft',
        onPress: () =>
          appAlert(
            'Coming soon',
            'Saving drafts will be available in a future update.',
          ),
      },
      { text: 'Discard', style: 'destructive', onPress: confirmDiscard },
    ]);
  }, [confirmDiscard]);

  const handleContinue = async () => {
    if (!canContinue) {
      const first = revealErrors();
      showToast(first ?? 'Please complete this step.', {
        type: 'error',
        title: 'Missing details',
      });
      return;
    }
    if (step < REVIEW_STEP) {
      next();
      return;
    }
    const listing = await submit(draft);
    if (listing) {
      navigation.replace('SellSuccess', { reference: listing.reference });
    }
  };

  const selectOption = (value: string) => {
    if (picker) {
      patch(pickerPatch(picker, value));
    }
    setPicker(null);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <StepType draft={draft} onChange={patch} />;
      case 2:
        return (
          <StepLocation
            draft={draft}
            onChange={patch}
            errors={errors}
            onPickCommunity={() => setPicker('community')}
          />
        );
      case 3:
        return (
          <StepDetails
            draft={draft}
            onChange={patch}
            errors={errors}
            onPick={setPicker}
          />
        );
      case 4:
        return (
          <StepPhotos
            photos={draft.photos}
            onAdd={addPhotos}
            onRemove={removePhoto}
          />
        );
      case 5:
        return <StepAmenities draft={draft} onChange={patch} />;
      case 6:
        return <StepContact draft={draft} onChange={patch} errors={errors} />;
      default:
        return <StepReview draft={draft} onEdit={editStep} />;
    }
  };

  return (
    <ScreenLayout
      title={`Step ${step} Of ${TOTAL_STEPS} · ${SELL_STEPS[step - 1]}`}
      leading="close"
      onBack={confirmDiscard}
      headerRight={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Listing options"
          hitSlop={12}
          onPress={openMenu}
        >
          <Ellipsis size={26} color={colors.textPrimary} strokeWidth={2.4} />
        </Pressable>
      }
      footer={
        <AppButton
          title={step === REVIEW_STEP ? 'Submit listing' : 'Continue'}
          loading={submitting}
          onPress={handleContinue}
        />
      }
    >
      <SellProgress step={step} total={TOTAL_STEPS} style={styles.progress} />
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
      >
        {renderStep()}
      </ScrollView>
      <OptionSheet
        visible={picker !== null}
        title={picker ? PICKER_TITLES[picker] : ''}
        options={picker ? pickerOptions(picker, communities) : []}
        value={picker ? pickerValue(picker, draft) : undefined}
        onSelect={selectOption}
        onClose={() => setPicker(null)}
      />
    </ScreenLayout>
  );
}

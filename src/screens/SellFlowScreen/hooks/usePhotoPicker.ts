import { useCallback } from 'react';
import { launchImageLibrary } from 'react-native-image-picker';
import { appAlert } from '../../../components';
import { MAX_PHOTOS } from '../data';

/** Opens the gallery and returns the new photo URIs (capped at MAX_PHOTOS). */
export function usePhotoPicker(
  current: string[],
  onChange: (photos: string[]) => void,
) {
  const addPhotos = useCallback(async () => {
    const remaining = MAX_PHOTOS - current.length;
    if (remaining <= 0) {
      return;
    }
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: remaining,
    });
    if (result.didCancel) {
      return;
    }
    if (result.errorCode) {
      appAlert(
        'Unable to open gallery',
        result.errorMessage ?? 'Please check photo permissions.',
      );
      return;
    }
    const uris = (result.assets ?? [])
      .map(asset => asset.uri)
      .filter((uri): uri is string => !!uri);
    onChange([...current, ...uris].slice(0, MAX_PHOTOS));
  }, [current, onChange]);

  const removePhoto = useCallback(
    (uri: string) => onChange(current.filter(p => p !== uri)),
    [current, onChange],
  );

  return { addPhotos, removePhoto };
}

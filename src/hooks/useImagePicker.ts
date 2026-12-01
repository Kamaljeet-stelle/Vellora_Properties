import { useCallback } from 'react';
import { launchImageLibrary, type Asset } from 'react-native-image-picker';
import { showToast } from '../components';
import type { PickedPhoto } from '../types';

/** Website upload limit for photos (cover, gallery, avatar). */
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

function toPicked(asset: Asset, index: number): PickedPhoto | null {
  if (!asset.uri) {
    return null;
  }
  const type = asset.type ?? 'image/jpeg';
  const ext = type.split('/')[1] ?? 'jpg';
  return {
    uri: asset.uri,
    name: asset.fileName ?? `photo-${Date.now()}-${index}.${ext}`,
    type,
  };
}

/** Picks photos from the library; drops files over 5 MB like the website. */
export function useImagePicker() {
  return useCallback(async (limit: number): Promise<PickedPhoto[]> => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: limit,
    });
    if (result.didCancel) {
      return [];
    }
    if (result.errorCode) {
      showToast(result.errorMessage ?? 'Please check photo permissions.', {
        type: 'error',
        title: 'Unable to open gallery',
      });
      return [];
    }
    const assets = result.assets ?? [];
    const ok = assets.filter(a => !a.fileSize || a.fileSize <= MAX_PHOTO_BYTES);
    if (ok.length < assets.length) {
      showToast('Photos must be 5 MB or smaller.', { type: 'error' });
    }
    return ok
      .map(toPicked)
      .filter((p): p is PickedPhoto => p != null);
  }, []);
}

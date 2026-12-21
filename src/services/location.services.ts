import Geolocation, {
  type GeolocationError,
} from '@react-native-community/geolocation';
import type { Coordinates } from '../utils/geo';

/** Thrown when the user has said no to location access. */
export class LocationPermissionDenied extends Error {
  constructor() {
    super(
      'Allow location access in Settings to see properties near you.',
    );
    this.name = 'LocationPermissionDenied';
  }
}

let configured = false;

function configure() {
  if (configured) {
    return;
  }
  // The library asks for permission itself (iOS "When in use", Android
  // fine/coarse) the first time a position is requested.
  Geolocation.setRNConfiguration({
    skipPermissionRequests: false,
    authorizationLevel: 'whenInUse',
    enableBackgroundLocationUpdates: false,
    locationProvider: 'auto',
  });
  configured = true;
}

const PERMISSION_DENIED = 1;
const isDenied = (e: unknown) =>
  (e as GeolocationError | undefined)?.code === PERMISSION_DENIED;

function readPosition(highAccuracy: boolean, timeout: number) {
  return new Promise<Coordinates>((resolve, reject) =>
    Geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      reject,
      {
        enableHighAccuracy: highAccuracy,
        timeout,
        // Reuse a fix only if it is under a minute old.
        maximumAge: 60 * 1000,
      },
    ),
  );
}

/**
 * The user's current position. Asks for permission when needed. Tries a
 * quick network fix first, then GPS, so it works indoors too.
 */
export async function getCurrentLocationService(): Promise<Coordinates> {
  configure();
  try {
    return await readPosition(false, 10000);
  } catch (first) {
    if (isDenied(first)) {
      throw new LocationPermissionDenied();
    }
    try {
      return await readPosition(true, 20000);
    } catch (second) {
      if (isDenied(second)) {
        throw new LocationPermissionDenied();
      }
      throw new Error(
        'We couldn’t find your location. Check that Location Services are on, then try again.',
      );
    }
  }
}

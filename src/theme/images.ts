const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

/** Remote placeholder photography until the API provides real media. */
export const remoteImages = {
  splash: unsplash('photo-1512453979798-5ea266f8880c'),
  onboarding: [
    unsplash('photo-1600607687939-ce8a6c25118c'),
    unsplash('photo-1600210492486-724fe5c67fb0'),
    unsplash('photo-1616594039964-ae9021a400a0'),
  ],
  sellHero: unsplash('photo-1545324418-cc1a3fa10c00'),
  promoBanner: unsplash('photo-1582672060674-bc2bd808a8b5', 600),
  estimateBanner: unsplash('photo-1512453979798-5ea266f8880c', 800),
  unsplash,
};

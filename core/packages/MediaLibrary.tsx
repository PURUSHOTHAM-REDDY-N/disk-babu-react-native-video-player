import * as MediaLibrary from 'expo-media-library';

export async function getVideoAssets() {
  try {
    const albumAssets = await MediaLibrary.getAssetsAsync({
      first: 100,
      mediaType: ['video', 'pairedVideo'],
    });

    console.log('Album assets fetched:', albumAssets.totalCount, albumAssets.assets.length);

    return albumAssets;
  } catch (error) {
    console.error('Error fetching assets:', error);
    return null;
  }
}

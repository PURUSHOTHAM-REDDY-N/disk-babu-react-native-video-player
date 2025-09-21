import * as VideoThumbnails from 'expo-video-thumbnails';

export const generateThumbnail = async (
  fileUrl: string
): Promise<VideoThumbnails.VideoThumbnailsResult | undefined> => {
  try {
    const videoThumbnail = await VideoThumbnails.getThumbnailAsync(fileUrl, { quality: 0.1 });
    return videoThumbnail;
  } catch (e) {
    console.warn(e);
  }
};

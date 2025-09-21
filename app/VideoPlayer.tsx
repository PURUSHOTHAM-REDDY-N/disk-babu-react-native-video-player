import { View, Text } from 'react-native';
import React from 'react';
import VideoPlayerScreen from '@/src/Videos/screens/VideoPlayerScreen';
import { VideoSource } from 'expo-video';
import { parseQueryParams } from 'expo-router/build/fork/getStateFromPath-forks';
import { useLocalSearchParams } from 'expo-router';

export default function VideoPlayer() {
  const { videoUrl } = useLocalSearchParams(); // Example video URL, replace with your own
  const videoSource: VideoSource = {
    uri: videoUrl.toString(),
    contentType: 'auto',
  };
  return (
    <View style={{ marginTop: 10, flex: 1, backgroundColor: 'black' }}>
      <VideoPlayerScreen videSource={videoSource} />
    </View>
  );
}

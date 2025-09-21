import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';

import VideoPage from '@/src/Videos/screens/VideosScreen';
import * as MediaLibrary from 'expo-media-library';

export default function HomeScreen() {
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions({
    granularPermissions: ['video', 'photo'],
  });
  // console.log('Media library permissions response:', permissionResponse);
  if (permissionResponse && permissionResponse?.status !== 'granted') {
    console.warn('Media library permissions not granted', permissionResponse?.status);
    requestPermission();
  }

  return (
    <SafeAreaView style={styles.container}>
      <VideoPage />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // optional dark background
  },
  assetsContainer: {
    marginTop: 16,
  },
  assetText: {
    fontSize: 16,
    color: 'white',
    marginBottom: 8,
  },
});

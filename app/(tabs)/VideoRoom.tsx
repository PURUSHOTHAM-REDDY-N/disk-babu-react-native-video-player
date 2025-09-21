import { View, Text, Button } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import { router, useLocalSearchParams, useFocusEffect } from 'expo-router';


export default function VideoRoom() {
  const { videoUrl } = useLocalSearchParams();
  const fallbackVideo =
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  const [adLoaded, setAdLoaded] = useState(false);


  return (
    <View
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}
    >
      <Text style={{ color: 'white', marginBottom: 16 }}>Watch Ad to Unlock Video</Text>
      {/* <Button disabled={!adLoaded} onPress={handleAdShow} title="Play Video" /> */}
    </View>
  );
}

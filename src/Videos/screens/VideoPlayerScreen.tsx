import { useEvent } from 'expo';
import { useVideoPlayer, VideoSource, VideoView } from 'expo-video';
import React from 'react';
import { StyleSheet, View, Button } from 'react-native';

const videoSourceMp4: VideoSource = {
  uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  useCaching: true,
  contentType: 'auto',
};
('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');

const videoM3u8: VideoSource = {
  uri: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.m3u8',
  contentType: 'auto',
  useCaching: true,
};

const videoWithMutliAudio: VideoSource = {
  uri: 'https://mirror.netcologne.de/CCC/congress/2019/h264-hd/36c3-11235-eng-deu-fra-36C3_Infrastructure_Review_hd.mp4',
};

export default function VideoPlayerScreen({ videSource }: { videSource: VideoSource }) {
  const player = useVideoPlayer(videSource, (player) => {
    player.loop = true;
    player.subtitleTrack = player.availableSubtitleTracks[0];
    player.showNowPlayingNotification = true;
  });

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  return (
    <View style={styles.contentContainer}>
      <VideoView style={styles.video} player={player} allowsFullscreen allowsPictureInPicture />
      <View style={styles.controlsContainer}>
        <Button
          title={isPlaying ? 'Pause' : 'Play'}
          onPress={() => {
            if (isPlaying) {
              player.pause();
            } else {
              player.play();
            }
          }}
        />
        {/* <BannerAd
          unitId={TestIds.BANNER}
          size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
          requestOptions={{
            requestNonPersonalizedAdsOnly: true,
          }}
        ></BannerAd> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 50,
  },
  video: {
    width: 350,
    height: 275,
  },
  controlsContainer: {
    padding: 10,
  },
});

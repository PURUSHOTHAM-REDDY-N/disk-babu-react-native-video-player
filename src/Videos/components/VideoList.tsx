import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { generateThumbnail } from '@/core/packages/VideoThumbnail';
import * as MediaLibrary from 'expo-media-library';
import { Link } from 'expo-router';

export default function VideoList() {
  const [thumbnails, setThumbnails] = useState<
    { id: string; filename: string; fileCreated: string; uri: string; thumbnailUri: string }[]
  >([]);
  const [endCursor, setEndCursor] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loading, setLoading] = useState(false);

  const fetchAssets = async () => {
    if (loading || !hasNextPage) return;
    setLoading(true);
    console.log('Fetching assets with cursor:', endCursor);
    try {
      const result = await MediaLibrary.getAssetsAsync({
        first: 10,
        after: endCursor ?? undefined,
        mediaType: ['video'],
        sortBy: [['creationTime', false]], // newest first
      });
      console.log('Fetched assets:', result.assets.length, 'from cursor:', result.endCursor);
      const assetsWithThumbnails = await Promise.all(
        result.assets.map(async (asset) => {
          try {
            const thumbnail = await generateThumbnail(asset.uri);
            return {
              id: asset.id,
              filename: asset.filename,
              fileCreated: new Date(asset.creationTime).toLocaleDateString(),
              uri: asset.uri,
              thumbnailUri: thumbnail?.uri ?? '',
            };
          } catch (err) {
            console.warn(`Failed to generate thumbnail for ${asset.filename}`, err);
            return {
              id: asset.id,
              filename: asset.filename,
              fileCreated: new Date(asset.creationTime).toLocaleDateString(),
              uri: asset.uri,
              thumbnailUri: '',
            };
          }
        })
      );

      setThumbnails((prev) => [...prev, ...assetsWithThumbnails]);
      setEndCursor(result.endCursor ?? null);
      setHasNextPage(result.hasNextPage);
    } catch (err) {
      console.error('Failed to fetch media assets:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: (typeof thumbnails)[0] }) => (
    <Link
      href={{ pathname: '/VideoPlayer', params: { videoUrl: item.uri } }}
      key={item.id}
      style={{ flexDirection: 'row', alignItems: 'center' }}
    >
      <View style={styles.assetItem}>
        {item.thumbnailUri ? (
          <Image
            style={{ borderRadius: 10, height: 100, width: 120 }}
            source={{ uri: item.thumbnailUri }}
          />
        ) : (
          <View style={styles.blackThumbnail} />
        )}
        <View style={{ flex: 1, flexDirection: 'column' }}>
          <Text style={styles.assetText}>{item.filename}</Text>
          <Text style={styles.assetText}>{item.fileCreated.toString()}</Text>
        </View>
      </View>
    </Link>
  );

  return (
    <FlatList
      data={thumbnails}
      ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.assetsContainer}
      onEndReached={fetchAssets}
      onEndReachedThreshold={0.5}
      ListFooterComponent={loading ? <ActivityIndicator size="large" color="#fff" /> : null}
    />
  );
}

const styles = StyleSheet.create({
  assetsContainer: {
    padding: 16,
  },
  assetItem: {
    marginBottom: 16,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  assetText: {
    fontSize: 16,
    color: 'white',
    marginLeft: 8,
  },
  blackThumbnail: {
    height: 100,
    width: 120,
    backgroundColor: 'black',
    borderRadius: 10,
  },
});

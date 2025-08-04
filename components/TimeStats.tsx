import React from 'react';
import { View, Text } from 'react-native';
import { useTimeStore } from '../stores/useTimeStore';

export default function TimeStats() {
  const { getTotalTime, getTodayTime, entries } = useTimeStore();

  const formatTime = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const totalTime = getTotalTime();
  const todayTime = getTodayTime();
  const totalEntries = entries.length;

  return (
    <View className="bg-white rounded-lg p-4 border border-gray-200">
      <Text className="text-lg font-semibold text-gray-900 mb-4">Statistics</Text>
      
      <View className="space-y-3">
        <View className="flex-row justify-between">
          <Text className="text-gray-600">Today's Time</Text>
          <Text className="font-semibold text-blue-600">{formatTime(todayTime)}</Text>
        </View>
        
        <View className="flex-row justify-between">
          <Text className="text-gray-600">Total Time</Text>
          <Text className="font-semibold text-gray-900">{formatTime(totalTime)}</Text>
        </View>
        
        <View className="flex-row justify-between">
          <Text className="text-gray-600">Total Entries</Text>
          <Text className="font-semibold text-gray-900">{totalEntries}</Text>
        </View>
      </View>
    </View>
  );
} 
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Play, Pause, Square } from "lucide-react-native";
import { useTimeStore } from "~/stores/useTimeStore";

export default function TrackScreen() {
  const { currentEntry, isTracking, startTimer, stopTimer, pauseTimer } =
    useTimeStore();

  const [description, setDescription] = useState("");
  const [project, setProject] = useState("");

  const handleStart = () => {
    if (description.trim()) {
      startTimer(description.trim(), project.trim() || undefined);
      setDescription("");
      setProject("");
    }
  };

  const handleStop = () => {
    stopTimer();
  };

  const handlePause = () => {
    pauseTimer();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 p-6">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Time Tracker
          </Text>
          <Text className="text-gray-600">Track your time efficiently</Text>
        </View>

        {/* Input Form */}
        <View className="bg-gray-50 rounded-lg p-4 mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            New Timer
          </Text>

          <TextInput
            className="bg-white border border-gray-300 rounded-lg px-4 py-3 mb-3"
            placeholder="What are you working on?"
            value={description}
            onChangeText={setDescription}
            editable={!isTracking}
          />

          <TextInput
            className="bg-white border border-gray-300 rounded-lg px-4 py-3 mb-4"
            placeholder="Project (optional)"
            value={project}
            onChangeText={setProject}
            editable={!isTracking}
          />

          {!isTracking ? (
            <TouchableOpacity
              className="bg-blue-600 rounded-lg py-3 flex-row items-center justify-center"
              onPress={handleStart}
              disabled={!description.trim()}
            >
              <Play size={20} color="white" />
              <Text className="text-white font-semibold ml-2">Start Timer</Text>
            </TouchableOpacity>
          ) : (
            <View className="flex-row space-x-3">
              <TouchableOpacity
                className="flex-1 bg-yellow-500 rounded-lg py-3 flex-row items-center justify-center"
                onPress={handlePause}
              >
                <Pause size={20} color="white" />
                <Text className="text-white font-semibold ml-2">Pause</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 bg-red-600 rounded-lg py-3 flex-row items-center justify-center"
                onPress={handleStop}
              >
                <Square size={20} color="white" />
                <Text className="text-white font-semibold ml-2">Stop</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Current Timer */}
        {currentEntry && (
          <View className="bg-green-50 rounded-lg p-4 mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-2">
              Currently Tracking
            </Text>
            <Text className="text-gray-900 font-medium">
              {currentEntry.description}
            </Text>
            {currentEntry.project && (
              <Text className="text-gray-600 text-sm">
                Project: {currentEntry.project}
              </Text>
            )}
            <Text className="text-green-600 font-semibold mt-2">
              Started: {currentEntry.startTime.toLocaleTimeString()}
            </Text>
          </View>
        )}

        {/* Recent Entries */}
      </ScrollView>
    </SafeAreaView>
  );
}

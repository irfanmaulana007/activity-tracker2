import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Settings } from "lucide-react-native";

export default function SettingsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 p-6 items-center justify-center">
        <Settings size={48} color="#3B82F6" />
        <Text className="text-2xl font-bold text-gray-900 mt-4">
          Settings
        </Text>
        <Text className="text-gray-600 mt-2 text-center">
          App settings will appear here
        </Text>
      </View>
    </SafeAreaView>
  );
} 
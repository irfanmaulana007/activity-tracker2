import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Clock } from "lucide-react-native";
import { useTimeStore } from "~/stores/useTimeStore";

export default function HomeScreen() {
  const { entries, getTotalTime, getTodayTime } = useTimeStore();

  const formatTime = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 p-6 ">
        <View className="bg-blue-50 rounded-lg p-4 mb-6">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-lg font-semibold text-gray-900">
              Today's Time
            </Text>
            <Clock size={20} color="#3B82F6" />
          </View>
          <Text className="text-2xl font-bold text-blue-600">
            {formatTime(getTodayTime())}
          </Text>
          <Text className="text-sm text-gray-600 mt-1">
            Total: {formatTime(getTotalTime())}
          </Text>
        </View>

        {entries.length > 0 && (
          <View>
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Recent Entries
            </Text>
            {entries
              .slice(-5)
              .reverse()
              .map((entry) => (
                <View
                  key={entry.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 mb-3"
                >
                  <Text className="text-gray-900 font-medium">
                    {entry.description}
                  </Text>
                  {entry.project && (
                    <Text className="text-gray-600 text-sm">
                      Project: {entry.project}
                    </Text>
                  )}
                  <Text className="text-gray-500 text-sm mt-1">
                    {entry.startTime.toLocaleDateString()}{" "}
                    {entry.startTime.toLocaleTimeString()}
                    {entry.endTime &&
                      ` - ${entry.endTime.toLocaleTimeString()}`}
                  </Text>
                  {entry.endTime && (
                    <Text className="text-blue-600 font-semibold mt-1">
                      Duration:{" "}
                      {formatTime(
                        entry.endTime.getTime() - entry.startTime.getTime()
                      )}
                    </Text>
                  )}
                </View>
              ))}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

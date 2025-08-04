import { Stack, router } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "~/components/Button";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!", headerShown: false }} />
      <View className="flex-1 gap-y-4 items-center justify-center bg-dark-20">
        <Text>This screen does not exist.</Text>
        <Button
          variant="primary"
          onPress={() => router.replace("/")}
          className="mx-auto"
          title="Go to home screen!"
        >
          <Text>Go to home screen!</Text>
        </Button>
      </View>
    </>
  );
}

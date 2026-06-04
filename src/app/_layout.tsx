import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{
      headerShown:false
    }}>
      <Stack.Screen 
      name="index"
      options={{
        title: "Safe Drive"
      }}
      />

        <Stack.Screen
        name="drive"
        options={{
          title: "Driving Session",
        }}
      />

      <Stack.Screen
        name="summary"
        options={{
          title: "Drive Summary",
        }}
      />
    </Stack>
  )
}

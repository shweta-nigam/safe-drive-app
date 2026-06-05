import { Stack } from "expo-router";
import {
  DriveProvider,
} from "../context/DriveContext";


export default function RootLayout() {
  return (

    <DriveProvider>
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
    </DriveProvider>
  )
}

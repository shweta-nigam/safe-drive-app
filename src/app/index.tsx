import { router } from "expo-router";
import {
  SafeAreaView,
} from "react-native-safe-area-context";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useState } from "react";

export default function DashboardScreen() {
  const [score , setScore ] = useState(100)
const [stats, setStats] = useState({
  trips:0,
  harshBreaking:0,
  sharpTurns:0,
  phoneHandling: 0
})
const [isDriving, setIsDriving] = useState(false)


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
    showsVerticalScrollIndicator={false}
  >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Safe Drive
          </Text>

          <Text style={styles.subtitle}>
            Monitor driving behavior & safety
          </Text>
        </View>
      </View>

      {/* Main Score Card */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>
          Driving Safety Score
        </Text>

        <Text style={styles.score}>
          {score}
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            Excellent Driver
          </Text>
        </View>
      </View>

      {/* Analytics */}
      <Text style={styles.sectionTitle}>
        Today's Overview
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
           {stats.trips}
          </Text>

          <Text style={styles.statLabel}>
            Trips
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            0
          </Text>

          <Text style={styles.statLabel}>
            Events
          </Text>
        </View>
      </View>

      {/* Event Breakdown */}
      <View style={styles.eventCard}>
        <Text style={styles.eventTitle}>
          Event Breakdown
        </Text>

        <View style={styles.eventRow}>
          <Text style={styles.eventLabel}>
            Harsh Braking
          </Text>

          <Text style={styles.eventValue}>
            {stats.harshBreaking}
          </Text>
        </View>

        <View style={styles.eventRow}>
          <Text style={styles.eventLabel}>
            Sharp Turns
          </Text>

          <Text style={styles.eventValue}>
            {stats.sharpTurns}
          </Text>
        </View>

        <View style={styles.eventRow}>
          <Text style={styles.eventLabel}>
            Phone Handling
          </Text>

          <Text style={styles.eventValue}>
            {stats.phoneHandling}
          </Text>
        </View>

        <View style={styles.eventRow}>
          <Text style={styles.eventLabel}>
            Device Movement
          </Text>

          <Text style={styles.eventValue}>
            0
          </Text>
        </View>
      </View>

      {/* Start Button */}
      <Pressable
        style={styles.button}
        onPress={() =>
          router.push("/drive")
        }
      >
        <Text style={styles.buttonText}>
          Start Drive
        </Text>
      </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FF",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom:50
  },

  header: {
    marginBottom: 24,
  },

  greeting: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: "#6B7280",
  },

  scoreCard: {
    backgroundColor: "#8B9DFF",
    borderRadius: 30,
    padding: 28,
    marginBottom: 28,

    shadowColor: "#8B9DFF",
    shadowOpacity: 0.35,
    shadowRadius: 18,

    elevation: 10,
  },

  scoreLabel: {
    color: "#E8ECFF",
    fontSize: 15,
  },

  score: {
    color: "#FFFFFF",
    fontSize: 72,
    fontWeight: "800",
    marginTop: 8,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginTop: 10,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },

  statsContainer: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,

    elevation: 4,
  },

  statValue: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
  },

  statLabel: {
    marginTop: 6,
    color: "#6B7280",
  },

  eventCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,

    elevation: 4,
  },

  eventTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },

  eventRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1FF",
  },

  eventLabel: {
    color: "#4B5563",
  },

  eventValue: {
    fontWeight: "700",
    color: "#111827",
  },

  button: {
    marginTop: "auto",
    backgroundColor: "#6F7EF7",
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: "center",

    shadowColor: "#6F7EF7",
    shadowOpacity: 0.35,
    shadowRadius: 14,

    elevation: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
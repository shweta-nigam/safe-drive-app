import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";

import { useDrive } from "../context/DriveContext";



export default function SummaryScreen() {
  const {
    score,
    duration,
    stats,
    events,
    resetDrive,
  } = useDrive();

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins
      .toString()
      .padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const getDriveRating = () => {
    if (score >= 90) return "Excellent Drive";
    if (score >= 75) return "Good Drive";
    if (score >= 60) return "Average Drive";

    return "Needs Improvement";
  };

  const handleFinish = () => {
    resetDrive();

    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}

        <View style={styles.header}>
          <Text style={styles.title}>
            Trip Summary
          </Text>

          <Text style={styles.subtitle}>
            Review your driving session.
          </Text>
        </View>

        {/* Score Card */}

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>
            FINAL SAFETY SCORE
          </Text>

          <Text style={styles.score}>
            {score}
          </Text>

          <Text style={styles.scoreStatus}>
            {getDriveRating()}
          </Text>
        </View>

        {/* Main Stats */}

        <View style={styles.grid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {formatDuration(duration)}
            </Text>

            <Text style={styles.statLabel}>
              Duration
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {stats.distance.toFixed(1)}
            </Text>

            <Text style={styles.statLabel}>
              Distance (km)
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {events.length}
            </Text>

            <Text style={styles.statLabel}>
              Total Events
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {stats.trips}
            </Text>

            <Text style={styles.statLabel}>
              Total Trips
            </Text>
          </View>
        </View>

        {/* Driving Analysis */}

        <View style={styles.analysisCard}>
          <Text style={styles.sectionTitle}>
            Driving Analysis
          </Text>

          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>
              Harsh Braking
            </Text>

            <Text style={styles.analysisValue}>
              {stats.harshBraking}
            </Text>
          </View>

          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>
              Harsh Acceleration
            </Text>

            <Text style={styles.analysisValue}>
              {stats.harshAcceleration}
            </Text>
          </View>

          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>
              Sharp Turns
            </Text>

            <Text style={styles.analysisValue}>
              {stats.sharpTurns}
            </Text>
          </View>

          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>
              Phone Handling
            </Text>

            <Text style={styles.analysisValue}>
              {stats.phoneHandling}
            </Text>
          </View>
        </View>

        {/* Events */}

        <View style={styles.eventsCard}>
          <Text style={styles.sectionTitle}>
            Detected Events
          </Text>

          {events.length === 0 ? (
            <Text style={styles.emptyText}>
              No unsafe events detected.
            </Text>
          ) : (
            events.map((event, index) => (
              <View
                key={index}
                style={styles.eventRow}
              >
                <View style={styles.dot} />

                <Text style={styles.eventText}>
                  {event}
                </Text>
              </View>
            ))
          )}
        </View>

        {/* Finish */}

        <Pressable
          style={styles.finishButton}
          onPress={handleFinish}
        >
          <Text style={styles.finishButtonText}>
            BACK TO DASHBOARD
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  background: "#0A0A0A",
  card: "#151515",
  card2: "#1D1D1D",

  olive: "#8BAE5A",

  text: "#FFFFFF",
  subtext: "#A0A0A0",

  border: "#272727",

  danger: "#D9534F",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: "800",
  },

  subtitle: {
    color: COLORS.subtext,
    marginTop: 6,
  },

  scoreCard: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.olive,
    marginBottom: 24,
  },

  scoreLabel: {
    color: COLORS.subtext,
    fontSize: 12,
    letterSpacing: 2,
  },

  score: {
    color: COLORS.olive,
    fontSize: 72,
    fontWeight: "800",
  },

  scoreStatus: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "600",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statCard: {
    width: "48%",
    backgroundColor: COLORS.card2,
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
  },

  statValue: {
    color: COLORS.olive,
    fontSize: 24,
    fontWeight: "700",
  },

  statLabel: {
    color: COLORS.subtext,
    marginTop: 5,
  },

  analysisCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },

  analysisRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  analysisLabel: {
    color: COLORS.subtext,
    fontSize: 15,
  },

  analysisValue: {
    color: COLORS.olive,
    fontWeight: "700",
    fontSize: 16,
  },

  eventsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },

  emptyText: {
    color: COLORS.subtext,
  },

  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.olive,
    marginRight: 12,
  },

  eventText: {
    color: COLORS.text,
  },

  finishButton: {
    backgroundColor: COLORS.olive,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  finishButtonText: {
    color: "#000",
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 1,
  },
});
import { useEffect } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";

import { useDrive } from "../context/DriveContext";
import { useDriveSensors } from "../hooks/useDriveSensors";

export default function DriveScreen() {
  const {
    score,
    duration,
    stats,
    events,
  } = useDrive();

  const {
    startDrive,
    stopDrive,
  } = useDriveSensors();

  useEffect(() => {
    startDrive();

    return () => {
      stopDrive();
    };
  }, []);

  const handleEndDrive = () => {
    stopDrive();

    router.push("/summary");
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins
      .toString()
      .padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const getScoreStatus = () => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Good";
    if (score >= 60) return "Average";

    return "Poor";
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}

        <View style={styles.headerCard}>
          <View style={styles.liveRow}>
            <View style={styles.liveDot} />

            <Text style={styles.liveText}>
              DRIVE ACTIVE
            </Text>
          </View>

          <Text style={styles.headerSubtitle}>
            Sensors monitoring your driving
          </Text>
        </View>

        {/* Score */}

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>
            LIVE SAFETY SCORE
          </Text>

          <Text style={styles.score}>
            {score}
          </Text>

          <Text style={styles.scoreStatus}>
            {getScoreStatus()}
          </Text>
        </View>

        {/* Stats */}

        <View style={styles.grid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {formatDuration(duration)}
            </Text>

            <Text style={styles.statLabel}>
              Drive Time
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {events.length}
            </Text>

            <Text style={styles.statLabel}>
              Events
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {stats.distance}
            </Text>

            <Text style={styles.statLabel}>
              Distance
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {stats.phoneHandling}
            </Text>

            <Text style={styles.statLabel}>
              Phone Usage
            </Text>
          </View>
        </View>

        {/* Events */}

        <View style={styles.eventsCard}>
          <Text style={styles.sectionTitle}>
            Live Events
          </Text>

          {events.length === 0 ? (
            <Text style={styles.emptyText}>
              No unsafe events detected.
            </Text>
          ) : (
            events
              .slice(-8)
              .reverse()
              .map((event, index) => (
                <View
                  key={index}
                  style={styles.eventRow}
                >
                  <View style={styles.eventDot} />

                  <Text style={styles.eventText}>
                    {event}
                  </Text>
                </View>
              ))
          )}
        </View>

        {/* End Drive */}

        <Pressable
          style={styles.endButton}
          onPress={handleEndDrive}
        >
          <Text style={styles.endButtonText}>
            END DRIVE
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

  headerCard: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
  },

  liveRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.olive,
    marginRight: 10,
  },

  liveText: {
    color: COLORS.text,
    fontWeight: "700",
    fontSize: 16,
  },

  headerSubtitle: {
    color: COLORS.subtext,
    marginTop: 8,
  },

  scoreCard: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.olive,
    marginBottom: 20,
  },

  scoreLabel: {
    color: COLORS.subtext,
    letterSpacing: 2,
    fontSize: 12,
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
    marginTop: 6,
  },

  eventsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },

  emptyText: {
    color: COLORS.subtext,
  },

  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  eventDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.olive,
    marginRight: 12,
  },

  eventText: {
    color: COLORS.text,
  },

  endButton: {
    backgroundColor: COLORS.danger,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  endButtonText: {
    color: "#FFF",
    fontWeight: "800",
    fontSize: 18,
    letterSpacing: 1,
  },
});
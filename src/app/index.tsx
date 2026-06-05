// import { router } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";

// import { useDrive } from "../context/DriveContext";

// export default function DashboardScreen() {
//   const { score, stats, duration, isDriving } = useDrive();

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView showsVerticalScrollIndicator={false}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.greeting}>Safe Drive</Text>

//             <Text style={styles.subtitle}>
//               Monitor driving behavior & safety
//             </Text>
//           </View>
//         </View>

//         {/* Main Score Card */}
//         <View style={styles.scoreCard}>
//           <Text style={styles.scoreLabel}>Driving Safety Score</Text>

//           <Text style={styles.score}>{score}</Text>

//           <View style={styles.badge}>
//             <Text style={styles.badgeText}>Excellent Driver</Text>
//           </View>
//         </View>

//         {/* Analytics */}
//         <Text style={styles.sectionTitle}>Today's Overview</Text>

//         <View style={styles.statsContainer}>
//           <View style={styles.statCard}>
//             <Text style={styles.statValue}>{stats.trips}</Text>

//             <Text style={styles.statLabel}>Trips</Text>
//           </View>

//           <View style={styles.statCard}>
//             <Text style={styles.statValue}>
//               {stats.harshBreaking +
//                 stats.harshAcceleration +
//                 stats.sharpTurns +
//                 stats.phoneHandling}
//             </Text>

//             <Text style={styles.statLabel}>Events</Text>
//           </View>
//         </View>

//         {/* Event Breakdown */}
//         <View style={styles.eventCard}>
//           <Text style={styles.eventTitle}>Event Breakdown</Text>

//           <View style={styles.eventRow}>
//             <Text style={styles.eventLabel}>Harsh Braking</Text>

//             <Text style={styles.eventValue}>{stats.harshBreaking}</Text>
//           </View>

//           <View style={styles.eventRow}>
//             <Text style={styles.eventLabel}>Sharp Turns</Text>

//             <Text style={styles.eventValue}>{stats.sharpTurns}</Text>
//           </View>

//           <View style={styles.eventRow}>
//             <Text style={styles.eventLabel}>Phone Handling</Text>

//             <Text style={styles.eventValue}>{stats.phoneHandling}</Text>
//           </View>

//           <View style={styles.eventRow}>
//             <Text style={styles.eventLabel}>Device Movement</Text>

//             <Text style={styles.eventValue}>0</Text>

//             <Text>Duration: {duration}s</Text>
//           </View>
//         </View>

//         {/* Start Button */}
//         <Pressable style={styles.button} onPress={() => router.push("/drive")}>
//           <Text style={styles.buttonText}>
//             {/* Start Drive */}
//             {isDriving ? "Driving Active" : "Not Driving"}
//           </Text>
//         </Pressable>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F4F6FF",
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     paddingBottom: 50,
//   },

//   header: {
//     marginBottom: 24,
//   },

//   greeting: {
//     fontSize: 32,
//     fontWeight: "700",
//     color: "#111827",
//   },

//   subtitle: {
//     marginTop: 6,
//     fontSize: 15,
//     color: "#6B7280",
//   },

//   scoreCard: {
//     backgroundColor: "#8B9DFF",
//     borderRadius: 30,
//     padding: 28,
//     marginBottom: 28,

//     shadowColor: "#8B9DFF",
//     shadowOpacity: 0.35,
//     shadowRadius: 18,

//     elevation: 10,
//   },

//   scoreLabel: {
//     color: "#E8ECFF",
//     fontSize: 15,
//   },

//   score: {
//     color: "#FFFFFF",
//     fontSize: 72,
//     fontWeight: "800",
//     marginTop: 8,
//   },

//   badge: {
//     alignSelf: "flex-start",
//     backgroundColor: "rgba(255,255,255,0.2)",
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 999,
//     marginTop: 10,
//   },

//   badgeText: {
//     color: "#FFF",
//     fontWeight: "600",
//   },

//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#111827",
//     marginBottom: 16,
//   },

//   statsContainer: {
//     flexDirection: "row",
//     gap: 14,
//     marginBottom: 20,
//   },

//   statCard: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//     borderRadius: 22,
//     padding: 20,

//     shadowColor: "#000",
//     shadowOpacity: 0.06,
//     shadowRadius: 10,

//     elevation: 4,
//   },

//   statValue: {
//     fontSize: 30,
//     fontWeight: "700",
//     color: "#111827",
//   },

//   statLabel: {
//     marginTop: 6,
//     color: "#6B7280",
//   },

//   eventCard: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 24,
//     padding: 20,
//     marginBottom: 24,

//     shadowColor: "#000",
//     shadowOpacity: 0.06,
//     shadowRadius: 10,

//     elevation: 4,
//   },

//   eventTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#111827",
//     marginBottom: 16,
//   },

//   eventRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#EEF1FF",
//   },

//   eventLabel: {
//     color: "#4B5563",
//   },

//   eventValue: {
//     fontWeight: "700",
//     color: "#111827",
//   },

//   button: {
//     marginTop: "auto",
//     backgroundColor: "#6F7EF7",
//     paddingVertical: 18,
//     borderRadius: 22,
//     alignItems: "center",

//     shadowColor: "#6F7EF7",
//     shadowOpacity: 0.35,
//     shadowRadius: 14,

//     elevation: 8,
//   },

//   buttonText: {
//     color: "#FFFFFF",
//     fontSize: 17,
//     fontWeight: "700",
//   },
// });

import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";

import { useDrive } from "../context/DriveContext";

export default function DashboardScreen() {
  const { score, stats, events } = useDrive();

  const getScoreMessage = () => {
    if (score >= 90) return "Excellent Driving";
    if (score >= 75) return "Good Driving";
    if (score >= 60) return "Needs Improvement";
    return "Drive Carefully";
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}

        <View style={styles.header}>
          <Text style={styles.logo}>SafeDrive</Text>

          <Text style={styles.subtitle}>
            Monitor your driving habits and improve road safety.
          </Text>
        </View>

        {/* Score Card */}

        <View style={styles.scoreCard}>
          <Text style={styles.cardLabel}>SAFETY SCORE</Text>

          <Text style={styles.score}>{score}</Text>

          <Text style={styles.scoreStatus}>{getScoreMessage()}</Text>
        </View>

        {/* Stats */}

        <Text style={styles.sectionTitle}>Statistics</Text>

        <View style={styles.grid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.trips}</Text>

            <Text style={styles.statLabel}>Total Trips</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.distance}</Text>

            <Text style={styles.statLabel}>Distance (km)</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.harshBraking}</Text>

            <Text style={styles.statLabel}>Harsh Braking</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.sharpTurns}</Text>

            <Text style={styles.statLabel}>Sharp Turns</Text>
          </View>
        </View>

        {/* Recent Events */}

        <View style={styles.activityCard}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>

          {events.length === 0 ? (
            <Text style={styles.emptyText}>
              No driving events recorded yet.
            </Text>
          ) : (
            events
              .slice(-5)
              .reverse()
              .map((event, index) => (
                <View key={index} style={styles.eventRow}>
                  <View style={styles.dot} />

                  <Text style={styles.eventText}>{event}</Text>
                </View>
              ))
          )}
        </View>

        {/* Start Drive */}

        <Pressable
          style={styles.startButton}
          onPress={() => router.push("/drive")}
        >
          <Text style={styles.startButtonText}>START DRIVE</Text>
        </Pressable>

        <Text style={styles.footer}>Safe driving starts with awareness.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  background: "#0A0A0A",
  card: "#151515",
  cardSecondary: "#1C1C1C",

  olive: "#8BAE5A",
  oliveDark: "#6D8D3D",

  text: "#FFFFFF",
  subtext: "#9CA3AF",

  border: "#252525",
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
    marginBottom: 24,
  },

  logo: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: 1,
  },

  subtitle: {
    color: COLORS.subtext,
    fontSize: 14,
    marginTop: 6,
    lineHeight: 22,
  },

  scoreCard: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    paddingVertical: 35,
    paddingHorizontal: 25,

    alignItems: "center",

    borderWidth: 1,
    borderColor: COLORS.olive,

    marginBottom: 30,
  },

  cardLabel: {
    color: COLORS.subtext,
    fontSize: 13,
    letterSpacing: 2,
  },

  score: {
    color: COLORS.olive,
    fontSize: 72,
    fontWeight: "800",

    marginTop: 10,
  },

  scoreStatus: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "600",
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",

    marginBottom: 25,
  },

  statCard: {
    width: "48%",

    backgroundColor: COLORS.cardSecondary,

    borderRadius: 20,

    paddingVertical: 24,
    paddingHorizontal: 16,

    marginBottom: 14,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  statValue: {
    color: COLORS.olive,
    fontSize: 26,
    fontWeight: "800",
  },

  statLabel: {
    color: COLORS.subtext,
    marginTop: 8,
    fontSize: 13,
  },

  activityCard: {
    backgroundColor: COLORS.card,

    borderRadius: 24,

    padding: 20,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginBottom: 28,
  },

  emptyText: {
    color: COLORS.subtext,
    fontSize: 14,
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
    fontSize: 14,
  },

  startButton: {
    backgroundColor: COLORS.olive,

    height: 62,

    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 20,
  },

  startButtonText: {
    color: "#000",

    fontSize: 18,
    fontWeight: "800",

    letterSpacing: 1,
  },

  footer: {
    textAlign: "center",

    color: COLORS.subtext,

    fontSize: 12,

    marginTop: 5,
  },
});

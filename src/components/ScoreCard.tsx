import { View, Text, StyleSheet } from "react-native";

type ScoreCardProps = {
  score: number;
};

export default function ScoreCard({
  score,
}: ScoreCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Driving Score
      </Text>

      <Text style={styles.score}>
        {score}
      </Text>

      <Text style={styles.rating}>
        Excellent Driver
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#8B9DFF",
    borderRadius: 28,
    padding: 24,
  },

  label: {
    color: "#EAEFFF",
    fontSize: 16,
  },

  score: {
    color: "#FFF",
    fontSize: 56,
    fontWeight: "700",
    marginTop: 10,
  },

  rating: {
    color: "#F4F6FF",
    marginTop: 8,
    fontSize: 15,
  },
});
import { View, Text, StyleSheet } from "react-native";

type StatCardProps = {
  title: string;
  value: number;
};

export default function StatCard({
  title,
  value,
}: StatCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>
        {value}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    minHeight: 110,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,

    elevation: 4,
  },

  value: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
  },

  title: {
    marginTop: 8,
    color: "#6B7280",
  },
});
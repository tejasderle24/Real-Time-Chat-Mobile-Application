import { Text, View, StyleSheet, Pressable } from "react-native";

export default function Index() {
  const pingBackend = async () => {
    try {
      const res = await fetch("http://172.25.193.27:5000/api/health");
      const data = await res.json();
      console.log(data.message);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>

      <Pressable style={styles.btn} onPress={pingBackend}>
        <Text style={styles.btnText}>Click me</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    marginTop: 20,
    backgroundColor: "red",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
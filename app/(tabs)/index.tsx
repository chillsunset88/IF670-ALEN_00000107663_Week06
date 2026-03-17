import { useState } from "react";
import styles from "../../AppStyles";
import { Text, View } from "react-native";
import { NIMInput } from "./input";

export default function Index() {
  const [nim, setNim] = useState("");

  return (
    <View style={styles.container}>
      <Text>{nim ? `NIM: ${nim}` : "Masukkan NIM"}</Text>
      <NIMInput nim={nim} onChange={setNim} />
    </View>
  );
}


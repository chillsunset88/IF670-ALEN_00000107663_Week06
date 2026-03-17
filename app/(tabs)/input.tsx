import { Text, TextInput, View, StyleSheet } from "react-native";

export interface CustomTextInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function CustomTextInput({ value, onChange }: CustomTextInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        value={value}
        placeholder="Input your name"
        style={styles.input}
        onChangeText={onChange}
      />
    </View>
  );
}

export interface NIMInputProps {
  nim: string;
  onChange: (value: string) => void;
}

export function NIMInput({ nim, onChange }: NIMInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>NIM</Text>
      <TextInput
        value={nim}
        placeholder="Input your NIM"
        style={styles.input}
        keyboardType="numeric"
        onChangeText={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 8,
  },
  label: {
    marginBottom: 4,
    fontWeight: "600",
  },
  input: {
    borderColor: "black",
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
  },
});

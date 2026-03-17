import { Text, TextInput, View } from 'react-native';

interface CustomProps {
    input: string;
    onChange: (value: string) => void;
}

const CustomTextInput = ({input, onChange}: CustomProps) => {
    return (
        <View>
            <Text>Name</Text>
            <TextInput
                value={input}
                placeholder="Input your name"
                style={{
                    borderColor: 'black',
                    borderWidth: 1,
                    padding: 10,
                    borderRadius: 8,
                }}
                onChangeText={onChange}
            />
        </View>
    );
};

export default CustomTextInput;

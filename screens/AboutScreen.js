import { View, Text, Button } from 'react-native';

export default function AboutScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 24 }}>About</Text>

      <Text>Full name: Ricardo Augusto Ferreira Lima</Text>
      <Text>Student ID: 101590278</Text>

      <Button
        title="Back to Main"
        onPress={() => navigation.navigate('Main')}
      />
    </View>
  );
}

import { Pressable, ScrollView, Text, View } from 'react-native';

export default function AboutScreen({ navigation, styles }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>COMP3074 · ASSIGNMENT 2</Text>
        <Text style={styles.heading}>About this app</Text>
        <Text style={styles.description}>
          A simple way to calculate regular pay, overtime pay, and tax.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student information</Text>

          <View style={styles.detail}>
            <Text style={styles.label}>FULL NAME</Text>
            <Text style={styles.name}>Ricardo Augusto Ferreira Lima</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detail}>
            <Text style={styles.label}>STUDENT ID</Text>
            <Text style={styles.studentId}>101590278</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Main')}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
        >
          <Text style={styles.backButtonText}>Back to calculator</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

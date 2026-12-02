import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen({ navigation }) {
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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F6FA',
  },
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 36,
    paddingBottom: 40,
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  eyebrow: {
    color: '#3461A8',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  heading: {
    color: '#14233B',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 10,
  },
  description: {
    color: '#53647C',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E0E7F0',
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    marginBottom: 24,
  },
  cardTitle: {
    color: '#14233B',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 28,
  },
  detail: {
    gap: 8,
  },
  label: {
    color: '#60728A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  name: {
    color: '#14233B',
    fontSize: 25,
    fontWeight: '700',
    lineHeight: 33,
  },
  divider: {
    backgroundColor: '#E8EDF4',
    height: 1,
    marginVertical: 24,
  },
  studentId: {
    color: '#14233B',
    fontSize: 25,
    fontWeight: '700',
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: '#2458A6',
    borderRadius: 14,
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  backButtonPressed: {
    backgroundColor: '#1B457F',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

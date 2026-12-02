import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const Drawer = createDrawerNavigator();

function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  function calculatePay() {
    setError('');
    setResults(null);

    if ([hours, hourlyRate, taxRate].some(value => value.trim() === '')) {
      setError('Please complete all three fields.');
      return;
    }

    const hoursNumber = Number(hours);
    const rateNumber = Number(hourlyRate);
    const taxPercent = Number(taxRate);

    if (![hoursNumber, rateNumber, taxPercent].every(Number.isFinite)) {
      setError('Please enter valid numbers.');
      return;
    }

    if (hoursNumber < 0 || rateNumber < 0) {
      setError('Hours and hourly rate cannot be negative.');
      return;
    }

    if (taxPercent < 0 || taxPercent > 100) {
      setError('Tax rate must be between 0 and 100.');
      return;
    }

    let pay;
    let overtimePay;

    if (hoursNumber <= 40) {
      pay = hoursNumber * rateNumber;
      overtimePay = 0;
    } else {
      pay = 40 * rateNumber;
      overtimePay = (hoursNumber - 40) * rateNumber * 1.5;
    }

    const totalPay = pay + overtimePay;
    const tax = pay * (taxPercent / 100);

    setResults({
      pay,
      overtimePay,
      totalPay,
      tax,
    });
  }

  return (
    <ScrollView
      style={mainStyles.screen}
      contentContainerStyle={mainStyles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={mainStyles.content}>
        <Text style={mainStyles.eyebrow}>COMP3074 · ASSIGNMENT 2</Text>
        <Text style={mainStyles.heading}>Pay Calculator</Text>
        <Text style={mainStyles.description}>
          Enter your hours, hourly rate, and tax rate to see your pay breakdown.
        </Text>

        <View style={mainStyles.card}>
          <Text style={mainStyles.cardTitle}>Your work details</Text>

          <View style={mainStyles.field}>
            <Text style={mainStyles.label}>HOURS WORKED</Text>
            <TextInput
              style={mainStyles.input}
              placeholder="e.g. 35"
              placeholderTextColor="#8A98AA"
              keyboardType="decimal-pad"
              value={hours}
              onChangeText={setHours}
              accessibilityLabel="Hours worked"
            />
          </View>

          <View style={mainStyles.field}>
            <Text style={mainStyles.label}>HOURLY RATE ($)</Text>
            <TextInput
              style={mainStyles.input}
              placeholder="e.g. 20"
              placeholderTextColor="#8A98AA"
              keyboardType="decimal-pad"
              value={hourlyRate}
              onChangeText={setHourlyRate}
              accessibilityLabel="Hourly rate in dollars"
            />
          </View>

          <View style={mainStyles.field}>
            <Text style={mainStyles.label}>TAX RATE (%)</Text>
            <TextInput
              style={mainStyles.input}
              placeholder="e.g. 10 for 10%"
              placeholderTextColor="#8A98AA"
              keyboardType="decimal-pad"
              value={taxRate}
              onChangeText={setTaxRate}
              accessibilityLabel="Tax rate percent"
            />
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={calculatePay}
          style={({ pressed }) => [
            mainStyles.calculateButton,
            pressed && mainStyles.calculateButtonPressed,
          ]}
        >
          <Text style={mainStyles.calculateButtonText}>Calculate pay</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('About')}
          style={({ pressed }) => [
            mainStyles.calculateButton,
            pressed && mainStyles.calculateButtonPressed,
          ]}
        >
          <Text style={mainStyles.calculateButtonText}>About</Text>
        </Pressable>

        {error ? <Text style={mainStyles.error}>{error}</Text> : null}

        {results && (
          <View style={mainStyles.resultsCard}>
            <Text style={mainStyles.cardTitle}>Pay breakdown</Text>
            <View style={mainStyles.resultRow}>
              <Text style={mainStyles.resultLabel}>Regular pay</Text>
              <Text style={mainStyles.resultValue}>${results.pay.toFixed(2)}</Text>
            </View>
            <View style={mainStyles.resultRow}>
              <Text style={mainStyles.resultLabel}>Overtime pay</Text>
              <Text style={mainStyles.resultValue}>${results.overtimePay.toFixed(2)}</Text>
            </View>
            <View style={mainStyles.divider} />
            <View style={mainStyles.resultRow}>
              <Text style={mainStyles.totalLabel}>Total pay</Text>
              <Text style={mainStyles.totalValue}>${results.totalPay.toFixed(2)}</Text>
            </View>
            <View style={mainStyles.resultRow}>
              <Text style={mainStyles.resultLabel}>Tax</Text>
              <Text style={mainStyles.resultValue}>${results.tax.toFixed(2)}</Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

function AboutScreen({ navigation }) {
  return (
    <ScrollView style={aboutStyles.screen} contentContainerStyle={aboutStyles.container}>
      <View style={aboutStyles.content}>
        <Text style={aboutStyles.eyebrow}>COMP3074 · ASSIGNMENT 2</Text>
        <Text style={aboutStyles.heading}>About this app</Text>
        <Text style={aboutStyles.description}>
          A simple way to calculate regular pay, overtime pay, and tax.
        </Text>

        <View style={aboutStyles.card}>
          <Text style={aboutStyles.cardTitle}>Student information</Text>

          <View style={aboutStyles.detail}>
            <Text style={aboutStyles.label}>FULL NAME</Text>
            <Text style={aboutStyles.name}>Ricardo Augusto Ferreira Lima</Text>
          </View>

          <View style={aboutStyles.divider} />

          <View style={aboutStyles.detail}>
            <Text style={aboutStyles.label}>STUDENT ID</Text>
            <Text style={aboutStyles.studentId}>101590278</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Main')}
          style={({ pressed }) => [
            aboutStyles.backButton,
            pressed && aboutStyles.backButtonPressed,
          ]}
        >
          <Text style={aboutStyles.backButtonText}>Back to calculator</Text>
        </Pressable>


      </View>
    </ScrollView>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Drawer.Navigator initialRouteName="Main">
            <Drawer.Screen name="Main" component={MainScreen} />
            <Drawer.Screen name="About" component={AboutScreen} />
          </Drawer.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const mainStyles = StyleSheet.create({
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
    marginBottom: 24,
  },
  field: {
    gap: 8,
    marginBottom: 20,
  },
  label: {
    color: '#60728A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D8E1EC',
    borderRadius: 12,
    minHeight: 52,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#14233B',
    backgroundColor: '#FFFFFF',
  },
  calculateButton: {
    alignItems: 'center',
    backgroundColor: '#2458A6',
    borderRadius: 14,
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  calculateButtonPressed: {
    backgroundColor: '#1B457F',
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  error: {
    color: '#b00020',
    fontSize: 16,
    marginBottom: 20,
  },
  resultsCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E0E7F0',
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 12,
    marginBottom: 16,
  },
  resultLabel: {
    color: '#53647C',
    fontSize: 16,
    flexShrink: 1,
  },
  resultValue: {
    color: '#14233B',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'right',
  },
  divider: {
    backgroundColor: '#E8EDF4',
    height: 1,
    marginBottom: 20,
  },
  totalLabel: {
    color: '#14233B',
    fontSize: 18,
    fontWeight: '700',
    flexShrink: 1,
  },
  totalValue: {
    color: '#2458A6',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'right',
  },
});

const aboutStyles = StyleSheet.create({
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

import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const Drawer = createDrawerNavigator();

function MainScreen() {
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
      contentContainerStyle={mainStyles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={mainStyles.title}>Pay Calculator</Text>

      <Text>Hours worked</Text>
      <TextInput
        style={mainStyles.input}
        placeholder="e.g. 35"
        keyboardType="decimal-pad"
        value={hours}
        onChangeText={setHours}
      />

      <Text>Hourly rate ($)</Text>
      <TextInput
        style={mainStyles.input}
        placeholder="e.g. 20"
        keyboardType="decimal-pad"
        value={hourlyRate}
        onChangeText={setHourlyRate}
      />

      <Text>Tax rate (%)</Text>
      <TextInput
        style={mainStyles.input}
        placeholder="e.g. 10 for 10%"
        keyboardType="decimal-pad"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <Button title="Calculate" onPress={calculatePay} />

      {error ? (
        <Text style={mainStyles.error}>{error}</Text>
      ) : null}

      {results && (
        <View style={mainStyles.results}>
          <Text style={mainStyles.resultText}>
            Pay: ${results.pay.toFixed(2)}
          </Text>
          <Text style={mainStyles.resultText}>
            Overtime pay: ${results.overtimePay.toFixed(2)}
          </Text>
          <Text style={mainStyles.resultText}>
            Total pay: ${results.totalPay.toFixed(2)}
          </Text>
          <Text style={mainStyles.resultText}>
            Tax: ${results.tax.toFixed(2)}
          </Text>
        </View>
      )}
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
  container: {
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  error: {
    color: '#b00020',
    fontSize: 16,
  },
  results: {
    marginTop: 12,
    padding: 16,
    backgroundColor: '#e8eef5',
    borderRadius: 8,
    gap: 10,
  },
  resultText: {
    fontSize: 18,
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

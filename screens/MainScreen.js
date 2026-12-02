import { useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  StyleSheet,
  Button,
  View,
} from 'react-native';

export default function MainScreen() {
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
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Pay Calculator</Text>

      <Text>Hours worked</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 35"
        keyboardType="decimal-pad"
        value={hours}
        onChangeText={setHours}
      />

      <Text>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 20"
        keyboardType="decimal-pad"
        value={hourlyRate}
        onChangeText={setHourlyRate}
      />

      <Text>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 10 for 10%"
        keyboardType="decimal-pad"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <Button title="Calculate" onPress={calculatePay} />

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      {results && (
        <View style={styles.results}>
          <Text style={styles.resultText}>
            Pay: ${results.pay.toFixed(2)}
          </Text>
          <Text style={styles.resultText}>
            Overtime pay: ${results.overtimePay.toFixed(2)}
          </Text>
          <Text style={styles.resultText}>
            Total pay: ${results.totalPay.toFixed(2)}
          </Text>
          <Text style={styles.resultText}>
            Tax: ${results.tax.toFixed(2)}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StyleSheet } from 'react-native';

import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

const Drawer = createDrawerNavigator();

function MainRoute(props) {
  return <MainScreen {...props} styles={mainStyles} />;
}

function AboutRoute(props) {
  return <AboutScreen {...props} styles={aboutStyles} />;
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Drawer.Navigator initialRouteName="Main">
            <Drawer.Screen name="Main" component={MainRoute} />
            <Drawer.Screen name="About" component={AboutRoute} />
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

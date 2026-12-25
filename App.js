import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/TaskListScreen';

export default function App() {
  return (
    <>
      <HomeScreen />
      <StatusBar style="dark" />
    </>
  );
}
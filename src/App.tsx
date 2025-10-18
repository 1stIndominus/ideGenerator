import { Navigator } from '@navigation/Navigator';
import { navigationRef } from '@navigation/utils';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer
        ref={navigationRef}
        onStateChange={navigationState => {}}
      >
        <StatusBar barStyle={'dark-content'} />
        <Navigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;

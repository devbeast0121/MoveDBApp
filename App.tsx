import React from 'react';
import { NativeBaseProvider } from 'native-base';
import { Provider } from 'react-redux';
import { store } from './src/store';
import LoginScreen from './src/screens/LoginScreen';

const App = () => {
  return (
    <Provider store={store}>
      <NativeBaseProvider>
        <LoginScreen />
      </NativeBaseProvider>
    </Provider>
  );
};

export default App;
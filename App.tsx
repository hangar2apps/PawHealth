import React from 'react';
import { DatabaseProvider } from './src/database/DatabaseContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <DatabaseProvider>
      <AppNavigator />
    </DatabaseProvider>
  );
}

import React, { useState } from 'react'
import AppLoading from 'expo-app-loading';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './navigation/AuthNavigator';
import AppNavigator from './navigation/AppNavigator';
import AuthContext from './auth/context';
import authStorage from './auth/storage';
import { OfflineNotice } from './components';


const App = () => {
  const [user, setUser] = useState();
  const [isReady, setIsReady] = useState(false);

  const restoreToken = async () => {
    const token = await authStorage.getToken();
    if (!token) return;
    setUser(JSON.parse(token));
  }

  if (!isReady) {
    return (
      <AppLoading
        startAsync={restoreToken}
        onFinish={() => setIsReady(true)}
        onError={console.warn}
      />
    );
  }

  return (
    <>    
      <OfflineNotice />
      <AuthContext.Provider value={{user, setUser}}>
        <NavigationContainer>
            { user ? <AppNavigator /> : <AuthNavigator/> }
        </NavigationContainer>
      </AuthContext.Provider>
    </>
  )
}

export default App

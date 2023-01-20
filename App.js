import React, { useState, useEffect } from 'react'
import * as SplashScreen from 'expo-splash-screen';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './navigation/AuthNavigator';
import AppNavigator from './navigation/AppNavigator';
import AuthContext from './auth/context';
import authStorage from './auth/storage';
import { OfflineNotice } from './components';


const App = () => {
  const [user, setUser] = useState();
  const [appIsReady, setAppIsReady] = useState(false);
  
  useEffect(() => {
      async function prepare() {
        try {
          const token = await authStorage.getToken();
          if (!token) return;
          setUser(JSON.parse(token));
          await new Promise(resolve => setTimeout(resolve, 2000));
        } catch (e) {
          console.warn(e);
        } finally {
          setAppIsReady(true);
          await SplashScreen.hideAsync();
        }
      }
  
      prepare();
  }, []);

  if (!appIsReady) {
      return null;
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

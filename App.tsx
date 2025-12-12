import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import NotifeeNotification from './src/notifee/NotifeeNotification'
import Home from './src/componant/Home'
import messaging from '@react-native-firebase/messaging';
const App = () => {

  useEffect(() => {
    const getFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      console.log('FCM Token:', token);
      return token;
    } catch (error) {
      console.log('Error getting Token ', error);
    }
  };
   getFCMToken()
    const unsubscribe =  messaging().onMessage(async remoteMessage => {
      Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });
    return unsubscribe;
  }, [])
  
  return (
  //  <NotifeeNotification/>
  // <Home/>
  )
}

export default App

const styles = StyleSheet.create({})
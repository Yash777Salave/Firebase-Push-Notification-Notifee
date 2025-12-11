import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import notifee, { AndroidStyle } from '@notifee/react-native';

const NotifeeNotification = () => {
  const onDisplayNotification = async () => {
    // Request permissions (required for iOS)
    await notifee.requestPermission();

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    // Display a notification
    await notifee.displayNotification({
      title: 'Lunch Time',
      body: 'Grab your deal and have a lunch !! ',
      android: {
        channelId,
        // smallIcon:  'https://www.foodandwine.com/thmb/DI29Houjc_ccAtFKly0BbVsusHc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b.jpg', // optional, defaults to 'ic_launcher'.
        // pressAction is needed if you want the notification to open the app when pressed
        pressAction: {
          id: 'default',
        },
        style: {
          type: AndroidStyle.BIGPICTURE,
          picture:
            'https://www.foodandwine.com/thmb/DI29Houjc_ccAtFKly0BbVsusHc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b.jpg',
        },
      },
    });
  };
  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={() => {
          onDisplayNotification();
        }}
      >
        <Text style={styles.buttonText}>Show Notification</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: 'green',
  },
  buttonText: {
    fontSize: 15,
    color: '#ffff',
  },
});
export default NotifeeNotification;

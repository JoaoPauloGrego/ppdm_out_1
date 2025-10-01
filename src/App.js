import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Accelerometer } from "expo-sensors";

export default function App() {
  const [data, setData] = useState({});
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    // Ativar o acelerômetro
    _subscribe();
    return () => _unsubscribe();
  }, []);

  const _subscribe = () => {
    setSubscription(
      Accelerometer.addListener(accelerometerData => {
        setData(accelerometerData);
      })
    );
    Accelerometer.setUpdateInterval(500); // atualiza a cada 0,5s
  };

  const _unsubscribe = () => {
    subscription && subscription.remove();
    setSubscription(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 Acelerometro</Text>
      <Text style={styles.text}>x: {data.x?.toFixed(2)}</Text>
      <Text style={styles.text}>y: {data.y?.toFixed(2)}</Text>
      <Text style={styles.text}>z: {data.z?.toFixed(2)}</Text>
    </View>
  );
}

import { Stack, Tabs } from "expo-router";
import React from "react";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{tabBarActiveTintColor:"coral"}}>
      {/* <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, focused }) => (focused ? <FontAwesome5 name="home" size={24} color={color} />:<AntDesign name="home" size={24} color={color} />) }} /> */}
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color }) =>  <FontAwesome5 name="home" size={24} color={color} /> }} />
      <Tabs.Screen name="login" options={{ title: "Login", tabBarIcon: ({ color }) =>  <FontAwesome5 name="sign-in-alt" size={24} color={color} /> }} />
    </Tabs>
  );
}
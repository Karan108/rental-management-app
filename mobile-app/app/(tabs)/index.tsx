import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.view}>
      {/* <Link href="/login" style={styles.button}>Go to Login</Link> */}
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button:{
    width:100,
    height:20,
    backgroundColor:"coral",
    borderRadius:8,
    textAlign:"center"
  },
  view:{
flex: 1,
        justifyContent: "center",
        alignItems: "center",
  }
})
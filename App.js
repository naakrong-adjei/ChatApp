import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

//import Chat from "./screens/Chat";
import Login from "./screens/Login";

const Stack = createNativeStackNavigator();

function ChatStack(){
  return (
    <Stack.Navigator>
      <Stack.Screen name='Login' component={Login} options={{ headerShown: false }}/>
    </Stack.Navigator>
  )
}

function RootNavigator(){
  return (
    <NavigationContainer>
      <ChatStack/>
    </NavigationContainer>
  )
}

export default function App() {
  return <RootNavigator/>
}



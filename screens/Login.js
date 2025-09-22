import React, {useState} from 'react'
import { View, Text, StyleSheet, Button, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';
const backImage = require("../assets/backImage.png");


export default function Login({navigation}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onHandleLogin = () =>{
    if (email !== "" && password !== "") {
      signInWithEmailAndPassword(auth, email, password)
        .then(() => console.log("Login success"))
        .catch((err) => Alert.alert("Login error", err.message));
    }
  }
  return (
    <View style={styles.container}>
      <Image source={backImage} style={styles.backImage}/>
      <SafeAreaView style={styles.form}>
        <Text style={styles.title}>Login</Text>
        <TextInput
          style={styles.input}
          placeholder='Enter your email'
          autoCapitalize='none'
          keyboardType='email-address'
          textContentType='emailAddress'
          autoFocus={true}
          value={email}
          onChangeText={(text) =>{
            setEmail(text)
          }}
        />
        <TextInput
          style={styles.input}
          placeholder='Enter your password'
          autoCapitalize='none'
          autoCorrect={false}
          secureTextEntry={true}
          textContentType='password'
          value={password}
          onChangeText={(text) =>{
            setPassword(text)
          }}
        />
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create ({
  container:{
    flex:1,
    backgroundColor: '#fff'
  },
  backImage:{
    width: '100%',
    height: 350,
    position: 'absolute',
    top:25,
    resizeMode:'cover'
  },
  form:{
    flex:1,
    paddingTop: 90,
    justifyContent:'center',
    marginHorizontal: 30
  },
  title:{
    fontSize: 36,
    fontWeight: 'bold',
    color:"#1F2937",
    alignSelf:"center",
    paddingBottom:10,
  },
  input:{
    backgroundColor:'#f6f7f8',
    height: 50,
    marginBottom: 30,
    fontSize: 16,
    borderRadius: 10,
    padding: 12,
  },
  button:{
    backgroundColor:'#F5C542',
    height:50,
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center',
    marginTop:40,
  },
})
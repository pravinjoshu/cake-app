import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons as Icon } from "@expo/vector-icons";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/slice/authSlice";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

// Password Validation
const validatePassword = (password: string) => password.length >= 6;

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const [active, setActive] = useState(false);

  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [signInData, setSignInData] = useState({
    email: "",
    password: "",
  });

  const [loadingSignUp, setLoadingSignUp] = useState(false);
  const [loadingSignIn, setLoadingSignIn] = useState(false);

  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Signup
  const handleSignUp = async () => {
    if (!signUpData.name) return Alert.alert("Error", "Enter Name");
    if (!signUpData.email) return Alert.alert("Error", "Enter Email");
    if (!validatePassword(signUpData.password))
      return Alert.alert("Error", "Password must be at least 6 characters");

    try {
      setLoadingSignUp(true);

      const res = await axios.post(`${API_URL}/register`, signUpData);

      if (res.data.success) {
        Alert.alert("Success", "Account Created Successfully");
        setActive(false);
      } else {
        Alert.alert("Error", res.data.message || "Signup Failed");
      }
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Signup Failed");
    } finally {
      setLoadingSignUp(false);
    }
  };

  // Login
  const handleSignIn = async () => {
    if (!signInData.email) return Alert.alert("Error", "Enter Email");
    if (!signInData.password) return Alert.alert("Error", "Enter Password");

    try {
      setLoadingSignIn(true);

      const res = await axios.post(`${API_URL}/login`, signInData);

      if (res.data.success) {
        dispatch(
          setToken({
            token: res.data.token,
            user: res.data.user,
          })
        );

        Alert.alert("Success", "Login Success");
 
        router.back();
      } else {
        Alert.alert("Error", res.data.message || "Login Failed");
      }
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Login Failed");
    } finally {
      setLoadingSignIn(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!active ? (
        <>
          <Text style={styles.title}>Sign In</Text>

          <TextInput
            placeholder="Email"
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            value={signInData.email}
            onChangeText={(text) =>
              setSignInData({ ...signInData, email: text })
            }
          />

          <View style={styles.passwordBox}>
            <TextInput
              placeholder="Password"
              secureTextEntry={!showSignInPassword}
              style={styles.passwordInput}
              value={signInData.password}
              onChangeText={(text) =>
                setSignInData({ ...signInData, password: text })
              }
            />

            <TouchableOpacity
              onPress={() => setShowSignInPassword(!showSignInPassword)}
            >
              <Icon
                name={showSignInPassword ? "eye" : "eye-off"}
                size={24}
                color="gray"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate("ForgetPassword")}
          >
            <Text style={styles.link}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleSignIn}>
            {loadingSignIn ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActive(true)}>
            <Text style={styles.switchText}>
              Don't have account? Sign Up
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.title}>Create Account</Text>

          <TextInput
            placeholder="Name"
            style={styles.input}
            value={signUpData.name}
            onChangeText={(text) =>
              setSignUpData({ ...signUpData, name: text })
            }
          />

          <TextInput
            placeholder="Email"
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            value={signUpData.email}
            onChangeText={(text) =>
              setSignUpData({ ...signUpData, email: text })
            }
          />

          <View style={styles.passwordBox}>
            <TextInput
              placeholder="Password"
              secureTextEntry={!showSignUpPassword}
              style={styles.passwordInput}
              value={signUpData.password}
              onChangeText={(text) =>
                setSignUpData({ ...signUpData, password: text })
              }
            />

            <TouchableOpacity
              onPress={() => setShowSignUpPassword(!showSignUpPassword)}
            >
              <Icon
                name={showSignUpPassword ? "eye" : "eye-off"}
                size={24}
                color="gray"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSignUp}>
            {loadingSignUp ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActive(false)}>
            <Text style={styles.switchText}>
              Already have account? Sign In
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
  },

  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  passwordInput: {
    flex: 1,
    padding: 14,
  },

  button: {
    backgroundColor: "#0e4d65",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  link: {
    color: "#0e4d65",
    textAlign: "right",
    marginBottom: 10,
  },

  switchText: {
    textAlign: "center",
    marginTop: 20,
    color: "#0e4d65",
    fontWeight: "600",
  },
});
import * as React from "react"
import {
  Text,
  TextInput,
  Button,
  View,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from "react-native"
import { useSignUp } from "@clerk/clerk-expo"
import { useRouter } from "expo-router"

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = React.useState("")
  const [username, setUsername] = React.useState("") // Reddit-style handle
  const [password, setPassword] = React.useState("")
  const [pendingVerification, setPendingVerification] = React.useState(false)
  const [code, setCode] = React.useState("")

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return

    try {
      // Create account with email + password
      await signUp.create({
        emailAddress,
        password,
      })

      // Save Reddit-style username right after signup
      // (use unsafeMetadata if username is not enabled in Clerk dashboard)
      await signUp.update({
        username: `u/${username}`,
        // or:
        // unsafeMetadata: { redditHandle: `u/${username}` },
      })

      // Send verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" })
      setPendingVerification(true)
    } catch (err: any) {
      console.error("Signup error:", JSON.stringify(err, null, 2))
      Alert.alert("Signup Failed", err.errors?.[0]?.longMessage || "Please try again.")
    }
  }

  // Handle email verification
  const onVerifyPress = async () => {
    if (!isLoaded) return

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({ code })

      if (signUpAttempt.status === "complete") {
        // ✅ Activate session after successful verification
        await setActive({ session: signUpAttempt.createdSessionId })
        router.replace("/")
      } else {
        console.error("Verification not complete:", JSON.stringify(signUpAttempt, null, 2))
        Alert.alert("Verification Failed", "Please check your code and try again.")
      }
    } catch (err: any) {
      console.error("Verification error:", JSON.stringify(err, null, 2))
      Alert.alert("Error", err.errors?.[0]?.longMessage || "Something went wrong.")
    }
  }

  if (pendingVerification) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Text style={styles.title}>Verify Your Email</Text>
        <TextInput
          style={styles.input}
          value={code}
          placeholder="Enter verification code"
          placeholderTextColor="#aaa"
          onChangeText={setCode}
        />
        <Button title="Verify" onPress={onVerifyPress} />
      </KeyboardAvoidingView>
    )
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Sign Up</Text>
      <TextInput
        style={styles.input}
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        placeholderTextColor="#aaa"
        onChangeText={setEmailAddress}
      />
      <TextInput
        style={styles.input}
        autoCapitalize="none"
        value={username}
        placeholder="Choose a username"
        placeholderTextColor="#aaa"
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        value={password}
        placeholder="Enter password"
        placeholderTextColor="#aaa"
        secureTextEntry
        onChangeText={setPassword}
      />
      <Button title="Continue" onPress={onSignUpPress} />
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "black",
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "white",
  },
})

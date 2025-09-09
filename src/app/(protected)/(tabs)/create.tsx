import React, { useRef, useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  TextInput,
  ScrollView,
  StatusBar,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";

export default function CreateScreen() {
  const [title, setTitle] = useState("");
  const [bodyText, setBodyText] = useState("");
  const titleRef = useRef<TextInput | null>(null);

  // autofocus (for debugging visibility)
  useEffect(() => {
    const t = setTimeout(() => {
      titleRef.current?.focus?.();
    }, 450);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.wrapper}>
        {/* header */}
        <View style={styles.header}>
          <AntDesign
            name="close"
            size={30}
            color="black"
            onPress={() => router.push("/(protected)/(tabs)")}
          />
          <Pressable
            onPress={() => console.log("Post pressed")}
            style={styles.postButton}
          >
            <Text style={styles.postText}>Post</Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0} // adjust if your header is larger
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingVertical: 12 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.communityContainer}>
              <Text style={styles.rstyles}>r/</Text>
              <Text style={{ fontWeight: "600" }}>Select a community</Text>
            </View>

            <TextInput
              ref={titleRef}
              placeholder="Title"
              placeholderTextColor="grey"
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              multiline
            />

            <TextInput
              placeholder="Body Text (optional)"
              placeholderTextColor="grey"
              style={styles.bodyInput}
              value={bodyText}
              onChangeText={setBodyText}
              multiline
            />

            {/* spacer so the keyboard doesn't push the last input off-screen */}
            <View style={{ height: 160 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "white",
  },
  wrapper: {
    flex: 1,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  postButton: {
    marginLeft: "auto",
  },
  postText: {
    color: "white",
    backgroundColor: "#115BCA",
    fontWeight: "bold",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  rstyles: {
    backgroundColor: "black",
    color: "white",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    fontWeight: "bold",
  },
  communityContainer: {
    flexDirection: "row",
    backgroundColor: "#EDEDED",
    borderRadius: 10,
    gap: 8,
    alignSelf: "flex-start",
    marginVertical: 10,
    padding: 6,
  },
  titleInput: {
    fontSize: 20,
    fontWeight: "700",
    paddingVertical: 12,
    color: "#000",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
    backgroundColor: "#fff",
  },
  bodyInput: {
    minHeight: 120,
    color: "#000",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
    backgroundColor: "#fff",
    textAlignVertical: "top",
  },
});

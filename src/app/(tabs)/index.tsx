import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import PostListItem from '../../components/PostListItem';
import posts from '../../../assets/data/posts.json';

export default function HomeScreen() {
  return (
    <ScrollView>
      <PostListItem post = {posts[0]}/>
      <PostListItem post = {posts[1]}/>
    </ScrollView>
  )
}

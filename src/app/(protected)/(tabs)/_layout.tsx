import CustomTabBarButton from "@/shared/ui/buttons/CustomTabBarButton";
import TabsNavigationHeader from "@/shared/ui/headers/TabsNavigationHeader";
import AppLayoutShell from "@/shared/ui/layouts/AppLayoutShell";
import {
  Entypo,
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function _layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#80c8ed",
        tabBarInactiveTintColor: "#45556c",
        header: () => <TabsNavigationHeader />,
      }}
      screenLayout={({ children }) => (
        <AppLayoutShell>{children}</AppLayoutShell>
      )}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="posts"
        options={{
          title: "Posts",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons size={28} name="post" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="createPost"
        options={{
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
        }}
      />

      <Tabs.Screen
        name="adoption/index"
        options={{
          title: "Adopciones",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="pets" color={color} />
          ),
        }}
      />

      {/* <Tabs.Screen
        name="chat"
        options={{
          title: "ChatGPT",
          tabBarIcon: ({ color }) => (
            <Entypo size={28} name="chat" color={color} />
          ),
        }}
      /> */}

      <Tabs.Screen
        name="myProfile"
        options={{
          title: "Mi perfil",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

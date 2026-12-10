import CustomTabBarButton from "@/shared/ui/buttons/CustomTabBarButton";
import TabsNavigationHeader from "@/shared/ui/headers/TabsNavigationHeader";
import AppLayoutShell from "@/shared/ui/layouts/AppLayoutShell";
import {
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useThemeStore } from "@/store/theme.store";

export default function TabsLayout() {
  const isDark = useThemeStore((s) => s.mode === "dark");

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#80c8ed",
        tabBarInactiveTintColor: isDark ? "#a1a1a1" : "#45556c",
        header: () => <TabsNavigationHeader />,
      }}
      screenLayout={({ children }) => (
        <AppLayoutShell>{children}</AppLayoutShell>
      )}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="myPosts/index"
        options={{
          title: "Mis Posts",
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

      <Tabs.Screen
        name="myProfile/index"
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

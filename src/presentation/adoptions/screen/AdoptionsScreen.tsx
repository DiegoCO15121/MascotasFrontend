import { View, Text } from "react-native";
import React from "react";
import {
  Tabs,
  TabsContentWrapper,
  TabsList,
  TabsTrigger,
  TabsTriggerText,
  TabsContent,
  TabsIndicator,
} from "@/shared/ui/tabs";

export default function AdoptionsScreen() {
  return (
    <View className=" bg-green-200 ">
      <Tabs defaultValue="requests">
        <TabsList>
          <TabsTrigger value="requests">
            <TabsTriggerText>Solicitudes</TabsTriggerText>
          </TabsTrigger>

          <TabsTrigger value="applications">
            <TabsTriggerText>Aplicaciones</TabsTriggerText>
          </TabsTrigger>
          <TabsIndicator />
        </TabsList>

        <TabsContentWrapper>
          <TabsContent value="requests">
            <Text>Requests</Text>
          </TabsContent>

          <TabsContent value="applications">
            <Text>Applications</Text>
          </TabsContent>
        </TabsContentWrapper>
      </Tabs>
    </View>
  );
}

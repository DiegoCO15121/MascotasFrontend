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
import RequestContent from "../components/RequestContent";
import ApplicationContent from "../components/ApplicationContent";

export default function AdoptionsScreen() {
  return (
    <View className="">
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

        <TabsContentWrapper className={"mt-8"}>
          <TabsContent value="requests">
            <RequestContent />
          </TabsContent>

          <TabsContent value="applications">
            <ApplicationContent />
          </TabsContent>
        </TabsContentWrapper>
      </Tabs>
    </View>
  );
}

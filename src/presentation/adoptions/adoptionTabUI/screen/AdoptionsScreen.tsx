import {
  Tabs,
  TabsContentWrapper,
  TabsList,
  TabsTrigger,
  TabsTriggerText,
  TabsContent,
  TabsIndicator,
} from "@/shared/ui/tabs";
import { View } from "react-native";
import React from "react";
import { useGetMyAdoptionRequests } from "../../request/hooks/useGetMyAdoptionRequests";
import RequestContent from "../components/RequestContent";

export default function AdoptionsScreen() {
  const { data: myRequest, isLoading: isLoadingMyRequest } =
    useGetMyAdoptionRequests({});

  const allMyRequest = myRequest?.pages.flatMap((page) => page.data) ?? [];

  return (
    <View >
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
            <RequestContent
              data={allMyRequest}
              isLoading={isLoadingMyRequest}
              isMyRequest
            />
          </TabsContent>

          <TabsContent value="applications">
            {/* <ApplicationContent /> */}
          </TabsContent>
        </TabsContentWrapper>
      </Tabs>
    </View>
  );
}

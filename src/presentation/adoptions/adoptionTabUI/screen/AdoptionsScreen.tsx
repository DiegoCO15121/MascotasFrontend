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
import { useGetMyReceivedAdoptionRequest } from "../../request/hooks/useGetMyReceivedAdoptionRequest";

export default function AdoptionsScreen() {
  const { data: myRequest, isLoading: isLoadingMyRequest } =
    useGetMyAdoptionRequests({});

  const { data: myReceivedRequest, isLoading: isLoadingMyReceviedRequest } =
    useGetMyReceivedAdoptionRequest({});

  const allMyRequest = myRequest?.pages.flatMap((page) => page.data) ?? [];

  const allMyReceivedRequest =
    myReceivedRequest?.pages.flatMap((page) => page.data) ?? [];

  return (
    <View className="py-10">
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
            {allMyReceivedRequest.length !== 0 ? (
              <RequestContent
                data={allMyReceivedRequest}
                isLoading={isLoadingMyReceviedRequest}
                isMyRequest={false}
              />
            ) : (
              <>{/* <EmptyState isMyRequest /> */}</>
            )}
          </TabsContent>

          <TabsContent value="applications">
            {allMyRequest.length !== 0 ? (
              <RequestContent
                data={allMyRequest}
                isLoading={isLoadingMyRequest}
                isMyRequest={true}
              />
            ) : (
              <>{/* <EmptyState isMyRequest={false} /> */}</>
            )}
          </TabsContent>
        </TabsContentWrapper>
      </Tabs>
    </View>
  );
}

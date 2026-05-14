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
import EmptyState from "../../request/components/EmptyState";

export default function AdoptionsScreen() {
  const { data: myRequest, isLoading: isLoadingMyRequest } =
    useGetMyAdoptionRequests({});

  const { data: myReceivedRequest, isLoading: isLoadingMyReceviedRequest } =
    useGetMyReceivedAdoptionRequest({});

  console.log(myReceivedRequest);

  const allMyRequest = myRequest?.pages.flatMap((page) => page.data) ?? [];

  const allMyReceivedRequest =
    myReceivedRequest?.pages.flatMap((page) => page.data) ?? [];

  return (
    <View>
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
            {allMyRequest.length !== 0 ? (
              <RequestContent
                data={allMyRequest}
                isLoading={isLoadingMyRequest}
                isMyRequest
              />
            ) : (
              <>{/* <EmptyState isMyRequest /> */}</>
            )}
          </TabsContent>

          <TabsContent value="applications">
            {allMyReceivedRequest.length !== 0 ? (
              <RequestContent
                data={allMyReceivedRequest}
                isLoading={isLoadingMyReceviedRequest}
                isMyRequest={false}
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

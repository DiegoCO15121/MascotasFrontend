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
  const {
    data: myRequest,
    fetchNextPage: fetchNextMyRequest,
    hasNextPage: hasNextMyRequest,
    isFetchingNextPage: isFetchingNextMyRequest,
    isLoading: isLoadingMyRequest,
  } = useGetMyAdoptionRequests({});

  const {
    data: myReceivedRequest,
    fetchNextPage: fetchNextReceivedRequest,
    hasNextPage: hasNextReceivedRequest,
    isFetchingNextPage: isFetchingNextReceivedRequest,
    isLoading: isLoadingMyReceviedRequest,
  } = useGetMyReceivedAdoptionRequest({});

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
            <RequestContent
              data={allMyReceivedRequest}
              isLoading={isLoadingMyReceviedRequest}
              isFetchingNextPage={isFetchingNextReceivedRequest}
              isMyRequest={false}
              onEndReached={() => {
                if (
                  hasNextReceivedRequest &&
                  !isFetchingNextReceivedRequest
                ) {
                  fetchNextReceivedRequest();
                }
              }}
            />
          </TabsContent>

          <TabsContent value="applications">
            <RequestContent
              data={allMyRequest}
              isLoading={isLoadingMyRequest}
              isFetchingNextPage={isFetchingNextMyRequest}
              isMyRequest={true}
              onEndReached={() => {
                if (hasNextMyRequest && !isFetchingNextMyRequest) {
                  fetchNextMyRequest();
                }
              }}
            />
          </TabsContent>
        </TabsContentWrapper>
      </Tabs>
    </View>
  );
}

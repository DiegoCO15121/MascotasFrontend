import {
  View,
  Text,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import PetDetailCard from "../components/PetDetailCard";
import { StandarButton } from "@/shared/ui/buttons";
import AppMapView from "@/shared/ui/appMapView/AppMapView";
import { BottomSheetRef } from "@/shared/ui/gluestack/bottomsheet";
import CustomBottomSheet from "../components/comments/CustomBottomSheet";
import NoProfilePicture from "@/shared/ui/icons/NoProfilePicture";
import { useGetPostById } from "../hooks/useGetPostById";
import { RouteProp, useRoute } from "@react-navigation/native";
import CarouselComponent from "@/shared/ui/paralax/CarouselComponent";
import { translatePostType } from "@/shared/lib/translatePostType";
import { POST_TYPE } from "@/domain/post/enums";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";
import { Redirect, useRouter } from "expo-router";
import { translatePetGender } from "@/shared/lib/translatePetGender";
import { translatePetSize } from "@/shared/lib/translatePetSize";
import { formatBreedSpecie } from "@/shared/lib/formatBreedSpecie";
import { Feather } from "@expo/vector-icons";
import { formatDate } from "@/shared/lib/formatDate";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { formatDaysAgo } from "@/shared/lib/formatDaysAgo";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

type RootStackParamList = {
  postDetail: { postId: string };
};

type PostDetailRouteProp = RouteProp<RootStackParamList, "postDetail">;

export default function DetailPostScreen() {
  const route = useRoute<PostDetailRouteProp>();
  const { postId } = route.params;
  const router = useRouter();

  const { data, isLoading, isError } = useGetPostById(postId);

  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  }>({ longitude: 0, latitude: 0 });

  const bottomSheetRef = useRef<BottomSheetRef | null>(null);
  useAutoLoader(isLoading);

  useEffect(() => {
    if (!data) return;
    const {
      petPost: { location },
    } = data;

    setLocation(location);
  }, [data]);

  const { data: addressData, isLoading: isLoadingAddress } = useGetAddress({
    lat: location.latitude,
    lng: location.longitude,
  });

  if (isError) return <Redirect href={"/home"} />;

  const isLostPost = data?.petPost.postType === POST_TYPE.LOST;

  if (data)
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, gap: 40, paddingBottom: 40 }}
        >
          <View className="gap-y-10 mb-10 flex-1">
            <View className="items-center">
              <CarouselComponent
                images={data.petPost.images ?? []}
                bottomData={
                  isLostPost
                    ? formatDaysAgo(data.petPost.lostPost?.lastSeenDate ?? "")
                    : undefined
                }
              />
            </View>

            <View className="bg-white dark:bg-neutral-900 rounded-xl p-10 gap-y-5">
              <View className="flex-row">
                <Text
                  className={`rounded-full py-1 px-3 font-bold  text-center uppercase text-xl 
          ${
            !isLostPost
              ? "bg-primary-color text-cyan-700"
              : "bg-red-200 text-red-700"
          }`}
                >
                  {translatePostType(data.petPost.postType)}
                </Text>
              </View>
              <View>
                <Text className="text-primary-color text-lg font-black">
                  Descripción de la mascota:
                </Text>
                <Text className="text-lg text-slate-700 dark:text-neutral-100 text-justify">
                  {data.petPost.pet.description}
                </Text>
              </View>

              {data.petPost.lostPost?.additionalInfo && (
                <View>
                  <Text className="text-primary-color text-lg font-black">
                    Detalles adicionales:
                  </Text>
                  <Text className="text-lg text-slate-700 dark:text-neutral-100 text-justify">
                    {data.petPost.lostPost.additionalInfo}
                  </Text>
                </View>
              )}

              {isLostPost && (
                <>
                  <View className="border border-slate-200 dark:border-neutral-800 w-full" />

                  <View>
                    <View className="flex-row items-center gap-1.5">
                      <Feather name="calendar" size={15} color="#94a3b8" />

                      <Text className="text-slate-500 dark:text-neutral-400 text-lg">
                        Ultimo visto:{" "}
                      </Text>
                      <Text className="text-slate-500 dark:text-neutral-400 text-lg">
                        {formatDate(data.petPost.lostPost?.lastSeenDate ?? "")}
                      </Text>
                    </View>

                    <View className="flex-row items-center gap-1.5">
                      <Feather name="clock" size={15} color="#94a3b8" />

                      <Text className="text-slate-500 dark:text-neutral-400 text-lg">
                        Ultima hora de visto:{" "}
                      </Text>
                      <Text className="text-slate-500 dark:text-neutral-400 text-lg">
                        {data.petPost.lostPost?.lastSeenTime} hrs
                      </Text>
                    </View>

                    {data.petPost.lostPost?.reward && (
                      <View className="flex-row items-center gap-1.5">
                        <MaterialIcons
                          name="attach-money"
                          size={20}
                          color="#ebc454"
                        />

                        <Text className="text-slate-500 dark:text-neutral-400 text-lg">
                          Recompensa:{" "}
                        </Text>
                        <Text className="text-slate-500 dark:text-neutral-400 text-lg">
                          ${data.petPost.lostPost?.reward} MXN
                        </Text>
                      </View>
                    )}
                  </View>
                </>
              )}
            </View>

            <View className="flex-1 gap-y-7">
              <View className="gap-y-5">
                <View className="flex-row items-center gap-x-5">
                  <View className="size-17 rounded-full overflow-hidden bg-slate-100 dark:bg-neutral-950 shrink-0">
                    {data.petPost.user.profileImage ? (
                      <Image
                        source={{ uri: data.petPost.user.profileImage }}
                        resizeMode="cover"
                        className="w-full h-full"
                      />
                    ) : (
                      <View className="w-full h-full items-center justify-center">
                        <NoProfilePicture />
                      </View>
                    )}
                  </View>
                  <Text className="text-2xl text-slate-700 dark:text-neutral-100 font-bold">
                    Propietario:{" "}
                    {data.petPost.user.person
                      ? data.petPost.user.person.firstName
                      : data.petPost.user.shelter?.name}
                  </Text>
                </View>

                {data.petPost.user.shelter && (
                  <Text className="text-slate-500 dark:text-neutral-400 text-justify text-lg">
                    {data.petPost.user.shelter.description}
                  </Text>
                )}
              </View>

              <View className="gap-y-5">
                <View>
                  <Text className="text-slate-500 dark:text-neutral-400 font-bold text-xl">
                    {!isLostPost
                      ? "Ubicación de adpción:"
                      : "Última ubicación conocida:"}
                  </Text>

                  {isLoadingAddress ? (
                    <View className="flex-1">
                      <SecondarySpinner size={0.25} />
                    </View>
                  ) : (
                    <Text className="text-primary-color font-semibold text-lg">
                      {addressData?.address
                        ? addressData.address
                        : "No fue posible recuperar la dirección"}
                    </Text>
                  )}
                </View>

                <View className="w-full h-70">
                  <AppMapView
                    isLostMap={isLostPost}
                    readonly
                    latitude={data.petPost.location.latitude}
                    longitude={data.petPost.location.longitude}
                  />
                </View>
              </View>
            </View>

            <View className="bg-white dark:bg-neutral-900 rounded-lg p-10 gap-y-10 flex-1">
              <View className="gap-y-3">
                <Text className="text-3xl font-black text-slate-700 dark:text-neutral-100">
                  {data.petPost.pet.petName}
                </Text>
                <Text className="font-bold text-lg text-primary-color">
                  Raza: {data.petPost.pet.breed.name}
                </Text>
                <Text className="font-bold text-lg text-primary-color">
                  Especie: {formatBreedSpecie(data.petPost.pet.breed.specie)}
                </Text>
              </View>

              <View className="gap-y-3 flex-1">
                <View className="gap-x-3 flex-row">
                  <PetDetailCard
                    title="Sexo"
                    data={translatePetGender(data.petPost.pet.sex)}
                  />
                  <PetDetailCard
                    title="Nacimiento"
                    data={data.petPost.pet.yearOfBirth?.toString() ?? ""}
                  />
                </View>
                <View className="gap-x-3 flex-row">
                  <PetDetailCard
                    title="Tamaño"
                    data={translatePetSize(data.petPost.pet.size!)}
                  />
                  <PetDetailCard
                    title="Color"
                    data={data.petPost.pet.color ?? ""}
                  />
                </View>
              </View>

              <View>
                {data.petPost.postType === POST_TYPE.ADOPTION ? (
                  <StandarButton
                    text="Enviar solicitud"
                    onPress={() =>
                      router.push({
                        pathname: `/adoption/request/[postId]/stepOneRequest`,
                        params: { postId: data.petPost.id },
                      })
                    }
                    disabled={!data.canRequestAdoption.canRequest}
                  />
                ) : (
                  <StandarButton
                    text="Dejar Comentario"
                    onPress={() => bottomSheetRef.current?.open()}
                  />
                )}
              </View>
            </View>

            <CustomBottomSheet
              postId={postId}
              bottomSheetRef={bottomSheetRef}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
}

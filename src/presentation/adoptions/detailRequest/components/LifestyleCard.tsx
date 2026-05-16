import { View } from "react-native";
import SectionCard from "./cardComponents/SectionCard";
import FieldLabel from "./cardComponents/FieldLabel";
import BoolBadge from "./cardComponents/BoolBadge";
import DetailBox from "./cardComponents/DetailBox";
import { AdoptionRequestDetailResponseType } from "@/domain/adoption/responses/adoptionRequestDetailResponse";

export default function LifestyleCard({
  hasAllergies,
  allergyDetails,
  hasOtherPets,
  otherPetsDetails,
}: Pick<
  AdoptionRequestDetailResponseType,
  "hasAllergies" | "allergyDetails" | "hasOtherPets" | "otherPetsDetails"
>) {
  return (
    <SectionCard
      iconName="auto-awesome"
      iconBg="#EEEDFE"
      iconColor="#534AB7"
      title="Estilo de vida"
      subtitle="Condiciones actuales del hogar"
    >
      <View className="gap-y-3">
        <View>
          <FieldLabel icon="warning-amber" label="¿Tiene alergias?" />
          <BoolBadge
            value={hasAllergies}
            trueLabel="Sí tiene alergias"
            falseLabel="Sin alergias"
          />
          {hasAllergies && allergyDetails && (
            <DetailBox text={allergyDetails} />
          )}
        </View>

        <View>
          <FieldLabel icon="pets" label="¿Tiene otras mascotas?" />
          <BoolBadge
            value={hasOtherPets}
            trueLabel="Sí tiene"
            falseLabel="No tiene"
          />
          {hasOtherPets && otherPetsDetails && (
            <DetailBox text={otherPetsDetails} />
          )}
        </View>
      </View>
    </SectionCard>
  );
}

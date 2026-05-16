import { Text, View } from "react-native";
import SectionCard from "./cardComponents/SectionCard";
import FieldLabel from "./cardComponents/FieldLabel";
import Badge from "./cardComponents/Badge";
import { HOUSING_ICONS, HOUSING_LABELS } from "../data/cardsData";
import BoolBadge from "./cardComponents/BoolBadge";
import { AdoptionRequestDetailResponseType } from "@/domain/adoption/responses/adoptionRequestDetailResponse";

export default function HousingCard({
  housingType,
  isOwned,
  allowsPets,
  hasChildren,
}: Pick<
  AdoptionRequestDetailResponseType,
  "housingType" | "isOwned" | "allowsPets" | "hasChildren"
>) {
  return (
    <SectionCard
      iconName="home"
      iconBg="#E1F5EE"
      iconColor="#0F6E56"
      title="Entorno y hogar"
      subtitle="Información sobre la vivienda"
    >
      <View className="gap-y-3">
        <View className="flex-row gap-x-4">
          <View className="flex-1">
            <FieldLabel icon="house" label="Tipo de vivienda" />
            {housingType ? (
              <Badge
                label={HOUSING_LABELS[housingType]}
                icon={HOUSING_ICONS[housingType]}
                variant="info"
              />
            ) : (
              <Badge label="Sin especificar" icon="remove" variant="neutral" />
            )}
          </View>
          <View className="flex-1">
            <FieldLabel icon="vpn-key" label="¿Es propietario?" />
            <BoolBadge
              value={isOwned}
              trueLabel="Propietario"
              falseLabel="Arrendatario"
            />
          </View>
        </View>

        <View>
          <FieldLabel icon="pets" label="¿Permite mascotas?" />
          {isOwned === true ? (
            <>
              <Badge label="Permitido" icon="check-circle" variant="yes" />
              <Text
                className="text-slate-400 italic mt-1"
                style={{ fontSize: 11 }}
              >
                Al ser propietario, se permite automáticamente.
              </Text>
            </>
          ) : (
            <BoolBadge
              value={allowsPets ?? false}
              trueLabel="Sí permite"
              falseLabel="No permite"
            />
          )}
        </View>

        <View>
          <FieldLabel icon="child-care" label="¿Hay niños en el hogar?" />
          <BoolBadge
            value={hasChildren}
            trueLabel="Sí hay niños"
            falseLabel="No hay niños"
          />
        </View>
      </View>
    </SectionCard>
  );
}

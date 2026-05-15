import { Text, View } from "react-native";
import SectionCard from "./cardComponents/SectionCard";
import FieldLabel from "./cardComponents/FieldLabel";
import FieldValue from "./cardComponents/FieldValue";
import BoolBadge from "./cardComponents/BoolBadge";
import DetailBox from "./cardComponents/DetailBox";

export default function CareCard({
  petStayLocation,
  hoursAlone,
  travelPlan,
  acceptsFollowUpVisits,
}: Pick<
  AdoptionRequestData,
  "petStayLocation" | "hoursAlone" | "travelPlan" | "acceptsFollowUpVisits"
>) {
  return (
    <SectionCard
      iconName="handshake"
      iconBg="#FAEEDA"
      iconColor="#854F0B"
      title="Cuidado y responsabilidad"
      subtitle="Compromisos del solicitante"
    >
      <View className="gap-y-3">
        <View>
          <FieldLabel icon="location-on" label="¿Dónde estará la mascota?" />
          <FieldValue value={petStayLocation} />
        </View>

        <View className="my-3 h-px bg-slate-100" />

        <View className="flex-row gap-x-4">
          <View className="flex-1">
            <FieldLabel icon="schedule" label="Horas solo al día" />
            <FieldValue
              value={hoursAlone !== null ? `${hoursAlone} hrs` : null}
            />
          </View>
          <View className="flex-1">
            <FieldLabel icon="event-available" label="Visitas de seguimiento" />
            <BoolBadge
              value={acceptsFollowUpVisits}
              trueLabel="Acepta"
              falseLabel="No acepta"
              trueIcon="check-circle"
              falseIcon="cancel"
            />
          </View>
        </View>

        <View className="my-3 h-px bg-slate-100" />

        <View>
          <FieldLabel icon="flight" label="Plan de viaje / ausencias" />
          {travelPlan ? (
            <DetailBox text={travelPlan} />
          ) : (
            <Text className="text-slate-400 italic" style={{ fontSize: 13 }}>
              Sin especificar
            </Text>
          )}
        </View>
      </View>
    </SectionCard>
  );
}

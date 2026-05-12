import { PET_STAY_LOCATION } from "@/domain/adoption/enums";
import {
  FontAwesome6,
  MaterialIcons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

export const petStayLocationItems = [
  {
    label: "Interior",
    value: PET_STAY_LOCATION.INDOOR,
    icon: FontAwesome6,
    iconName: "house-chimney",
  },
  {
    label: "Patio",
    value: PET_STAY_LOCATION.PATIO,
    icon: MaterialIcons,
    iconName: "deck",
  },
  {
    label: "Jardín",
    value: PET_STAY_LOCATION.GARDEN,
    icon: MaterialCommunityIcons,
    iconName: "tree",
  },
];

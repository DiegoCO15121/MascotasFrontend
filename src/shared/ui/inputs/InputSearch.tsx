import React from "react";
import { Input, InputField, InputSlot } from "../gluestack/input";
import { FontAwesome } from "@expo/vector-icons";

export default function InputSearch() {
  return (
    <Input className="w-full">
      <InputSlot>
        <FontAwesome name="search" size={16} color="#62748e" />
      </InputSlot>
      <InputField placeholder="Buscar..." />
    </Input>
  );
}

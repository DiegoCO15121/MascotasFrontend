import React from "react";
import { View } from "react-native";
import { Control, Path, type FieldValues } from "react-hook-form";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from "@/shared/ui/gluestack/form-control";
import { useBreedSearch } from "../hooks/useBreedSearch";
import { SearchInputRow } from "./SearchInputRow";
import { SelectionBadge } from "./SelectionBadge";
import { BreedDropdown } from "./BreedDropdown";
import { Breed } from "@/domain/breed/entities/Breed";


type BreedSearchInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  data: Breed[];
  onSearch: (query: string) => void;
  label?: string;
  placeholder?: string;
  required?: string;
  isLoading?: boolean;
  debounceMs?: number;
};

export default function BreedSearchInput<T extends FieldValues>({
  control,
  name,
  data,
  onSearch,
  label = "Raza",
  placeholder = "Buscar raza...",
  required,
  isLoading = false,
  debounceMs = 400,
}: BreedSearchInputProps<T>) {
  const {
    inputText,
    selectedId,
    selectedName,
    isOpen,
    isFocused,
    isDebouncing,
    spin,
    error,
    handleChangeText,
    handleSelect,
    handleClear,
    handleFocus,
    handleBlur,
  } = useBreedSearch({ control, name, required, debounceMs, onSearch });

  const hasSelection = Boolean(selectedId && selectedName);
  const showDropdown = isOpen && (data.length > 0 || isLoading);

  const borderColor = error
    ? "border-red-500"
    : isFocused
      ? "border-blue-500"
      : "border-slate-500";

  return (
    <FormControl isInvalid={!!error}>
      <View className="w-full gap-y-1">
        <FormControlLabel>
          <FormControlLabelText className="text-slate-500 dark:text-neutral-400">
            {label}
          </FormControlLabelText>
        </FormControlLabel>

        <SearchInputRow
          inputText={inputText}
          placeholder={placeholder}
          isFocused={isFocused}
          isOpen={isOpen}
          isDebouncing={isDebouncing}
          spin={spin}
          borderColor={borderColor}
          onChangeText={handleChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onClear={handleClear}
        />

        {hasSelection && !isOpen ? (
          <SelectionBadge name={selectedName} />
        ) : null}

        {showDropdown ? (
          <BreedDropdown
            data={data}
            selectedId={selectedId}
            isLoading={isLoading}
            onSelect={handleSelect}
          />
        ) : null}

        <FormControlError>
          <FormControlErrorText>{error?.message}</FormControlErrorText>
        </FormControlError>
      </View>
    </FormControl>
  );
}

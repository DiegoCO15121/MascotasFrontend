import React from 'react'
import {
  BottomSheet, BottomSheetContent,
  BottomSheetBackdrop,
  BottomSheetDragIndicator,
  BottomSheetItem,
  BottomSheetItemText,
  BottomSheetPortal,
  BottomSheetRef
} from '@/shared/ui/gluestack/bottomsheet'



type CustomBottomSheetProps = {
bottomSheetRef: React.RefObject<BottomSheetRef | null>
}

export default function CustomBottomSheet({bottomSheetRef} : CustomBottomSheetProps) {
  return (
    <BottomSheet ref={bottomSheetRef}  >
     {/*  <BottomSheetTrigger>
        <Text>Open BottomSheet</Text>
      </BottomSheetTrigger> */}
      <BottomSheetPortal
        snapPoints={['75%', '90%']}
        backdropComponent={BottomSheetBackdrop}
        handleComponent={BottomSheetDragIndicator}
      >
        <BottomSheetContent>
          <BottomSheetItem>
            <BottomSheetItemText>Comentario</BottomSheetItemText>
          </BottomSheetItem>
          <BottomSheetItem>
            <BottomSheetItemText>Comentario</BottomSheetItemText>
          </BottomSheetItem>
          <BottomSheetItem>
            <BottomSheetItemText>Comentario</BottomSheetItemText>
          </BottomSheetItem>
        </BottomSheetContent>
      </BottomSheetPortal>
    </BottomSheet>
  )
}
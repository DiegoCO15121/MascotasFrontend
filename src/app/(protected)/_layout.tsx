import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

export default function _layout() {
  return (
    <NativeTabs>
        <NativeTabs.Trigger name='home'>
            <Label>Home</Label>
             <Icon sf="house.fill" drawable="custom_android_drawable" />
        </NativeTabs.Trigger>
    </NativeTabs>
  )
}
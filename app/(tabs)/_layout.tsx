import { Tabs } from "expo-router";
import { View } from "react-native-reanimated/lib/typescript/Animated";

const TabLayout = () => {
  const Tanicon = ({focused.icon}: TabIconProps)=>{
    return (
      <View>
       
      </View>
    )
  }
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{ title: tab.title, tabBarIcon: ({focused})=> }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;

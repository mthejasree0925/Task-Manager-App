import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TabBarIcon } from "../components/TabBarIcon";
import { MaterialIcons } from "@expo/vector-icons";
import Tasks from "../screens/Tasks";
import Errors from "../screens/Errors";
import SignOut from "../screens/SignOut";
import { useTranslation } from "react-i18next";
const Tab = createBottomTabNavigator();

const BottomTabs = ({ userRole }: any) => {
    const { t } = useTranslation();

  return (

    <Tab.Navigator
     id="bottom-tabs"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          //representing icons 
          const iconMap: Record<string, keyof typeof MaterialIcons.glyphMap> = {
            Tasks: 'list',
            Error: 'error-outline',
            SignOut: 'logout',
          };
          const iconName = iconMap[route.name] || 'circle';
          return (
            <TabBarIcon
              name={iconName}
              size={size}
              color={color}
              focused={focused}
            />
          );
        },
        tabBarActiveTintColor: '#1976d2',
        tabBarInactiveTintColor: '#757575',
      })}
    >
      <Tab.Screen name="Tasks" component={Tasks}   options={{ title: t("signin.bottomtab1") }}/>
      {userRole === 'admin' && (
        <Tab.Screen  name ="Errors" component={Errors}  options={{ title: t("signin.bottomtab2") }}/>
      )}
      <Tab.Screen
        name="SignOut" component={SignOut} options={{ title: t("signin.bottomtab3") }} />

    </Tab.Navigator>
  );
}

export default BottomTabs;
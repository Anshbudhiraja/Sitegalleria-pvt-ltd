import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import StudentForm from "../screens/StudentForm";
import StudentsList from "../screens/StudentDisplay";
import Ionicons from "react-native-vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true, 
        tabBarStyle: {
          height: 60,
          paddingBottom: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "AddStudent") {
            iconName = focused ? "person-add" : "person-add-outline";
          } else if (route.name === "Students") {
            iconName = focused ? "list" : "list-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="AddStudent"
        component={StudentForm}
        options={{ tabBarLabel: "Add Student" }}
      />

      <Tab.Screen
        name="Students"
        component={StudentsList}
        options={{ tabBarLabel: "Leads" }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;

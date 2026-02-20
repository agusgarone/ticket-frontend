import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="authentication"
        options={{
          title: "Login",
        }}
      />
      <Stack.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />
      <Stack.Screen
        name="event-detail"
        options={{
          title: "Evento",
        }}
      />
      <Stack.Screen
        name="event-edit"
        options={{
          title: "Editar evento",
        }}
      />
      <Stack.Screen
        name="ticket-edit"
        options={{
          title: "Editar ticket",
        }}
      />
      <Stack.Screen
        name="account"
        options={{
          title: "Perfil",
        }}
      />
      <Stack.Screen
        name="test"
        options={{
          title: "Testing",
        }}
      />
    </Stack>
  );
}

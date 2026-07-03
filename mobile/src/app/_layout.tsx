// import { AuthProvider, useAuth } from "@/contexts/AuthContexts";
// import { Stack } from "expo-router";

// function Layout() {
//   const { user, isLoading } = useAuth();
//   const isLoggedIn = !!user;
//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Protected guard={!isLoggedIn}>
//         <Stack.Screen name="(auth)" />
//       </Stack.Protected>
//       <Stack.Protected guard={isLoggedIn}>
//         <Stack.Screen name="(tabs)" />
//       </Stack.Protected>
//     </Stack>
//   );
// }

// export default function RootLayout() {
//   <AuthProvider>
//     <Layout />
//   </AuthProvider>
// }


import { AuthProvider, useAuth } from "@/contexts/AuthContexts";
import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";

function Layout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const isLoggedIn = !!user;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}
import { Drawer } from "expo-router/drawer";
import { View, Image } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";

function CustomDrawerContent(props: any) {

  return (
    <DrawerContentScrollView {...props}>
      
      {/* 🔴 TOPO COM IMAGEM */}
      <View style={{ padding: 20, alignItems: "center" }}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={{
            width: 250,
            height: 250,
            borderRadius: 40,
            marginBottom: 10,
          }}
        />
      </View>

      {/* ITENS */}
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

export default function Layout() {
  return (
    <Drawer
  drawerContent={(props) => <CustomDrawerContent {...props} />}
  screenOptions={{
    headerShown: false,
    drawerPosition: "right",

    drawerStyle: {
      width: 260, // 👈 largura menor
    },

    drawerActiveBackgroundColor: "#E60000",
    drawerActiveTintColor: "#fff",
    drawerInactiveTintColor: "#999",
  }}
>
      <Drawer.Screen name="index" options={{ title: "Procedimentos" }} />
      <Drawer.Screen name="quiz" options={{ title: "Quiz" }} />
      <Drawer.Screen name="configuracoes" options={{ title: "Configurações"}} />
      <Drawer.Screen name="sobre" options={{ title: "Sobre nós" }} />
    </Drawer>
  );
}
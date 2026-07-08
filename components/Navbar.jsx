import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";

export default function Navbar() {
  return (
    <View style={styles.navbar}>
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.titulo}>EasyMatric</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Text style={styles.link}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/nosotros")}>
          <Text style={styles.link}>Nosotros</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/servicios")}>
          <Text style={styles.link}>Servicios</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/preguntas")}>
          <Text style={styles.link}>Preguntas</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/contacto")}>
          <Text style={styles.link}>Contacto</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#152e4d",
    paddingTop: 45,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 45,
    height: 45,
    marginRight: 10,
  },

  titulo: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  menu: {
    flexDirection: "row",
    gap: 20,
  },

  link: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
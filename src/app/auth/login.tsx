import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Login() {
  const [accessType, setAccessType] = useState<"student" | "professor">(
    "student"
  );

  const [ra, setRa] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin() {
    console.log({
      accessType,
      ra,
      password,
    });

    router.replace("/(tabs)/home");
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.logoArea}>
        <View style={styles.logoIcon}>
          <Ionicons name="school-outline" size={26} color="#FFF" />
        </View>

        <View>
          <Text style={styles.logoTitle}>FatecHub</Text>
          <Text style={styles.logoSubtitle}>Portal do Aluno</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Bem-vindo de volta!</Text>

        <Text style={styles.subtitle}>
          Entre com suas credenciais para acessar
        </Text>

        <Text style={styles.label}>Tipo de Acesso</Text>

        <View style={styles.accessRow}>
          <Pressable
            style={[
              styles.accessButton,
              accessType === "student" && styles.accessButtonActive,
            ]}
            onPress={() => setAccessType("student")}
          >
            <Ionicons
              name="person-circle-outline"
              size={34}
              color={accessType === "student" ? "#202892" : "#98A0B3"}
            />

            <Text
              style={[
                styles.accessText,
                accessType === "student" && styles.accessTextActive,
              ]}
            >
              Aluno
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.accessButton,
              accessType === "professor" && styles.accessButtonActive,
            ]}
            onPress={() => setAccessType("professor")}
          >
            <Ionicons
              name="briefcase-outline"
              size={34}
              color={accessType === "professor" ? "#202892" : "#98A0B3"}
            />

            <Text
              style={[
                styles.accessText,
                accessType === "professor" && styles.accessTextActive,
              ]}
            >
              Professor
            </Text>
          </Pressable>
        </View>

        <Text style={styles.label}>
          {accessType === "student"
            ? "RA (Registro Acadêmico)"
            : "Matrícula"}
        </Text>

        <TextInput
          style={styles.input}
          placeholder={
            accessType === "student"
              ? "Digite seu RA"
              : "Digite sua matrícula"
          }
          placeholderTextColor="#7A8394"
          value={ra}
          onChangeText={setRa}
        />

        <Text style={styles.label}>Senha</Text>

        <View style={styles.passwordBox}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Digite sua senha"
            placeholderTextColor="#7A8394"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#8D96A8"
            />
          </Pressable>
        </View>

        <Pressable style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Entrar</Text>
        </Pressable>

        <Pressable>
          <Text style={styles.forgotText}>Esqueci minha senha</Text>
        </Pressable>

        <Pressable>
          <Text style={styles.registerText}>
            Primeiro acesso?{" "}
            <Text style={styles.registerBold}>Cadastre-se</Text>
          </Text>
        </Pressable>
      </View>

      <View style={styles.demoBox}>
        <Text style={styles.demoTitle}>💡 Acesso Demo</Text>

        <View style={styles.demoRow}>
          <Ionicons
            name="person-circle-outline"
            size={16}
            color="#FFF"
          />

          <Text style={styles.demoText}>
            <Text style={styles.demoBold}>Aluno:</Text> Use qualquer
            RA/senha para acessar
          </Text>
        </View>

        <View style={styles.demoRow}>
          <Ionicons
            name="briefcase-outline"
            size={16}
            color="#FFF"
          />

          <Text style={styles.demoText}>
            <Text style={styles.demoBold}>Professor:</Text> Use qualquer
            matrícula/senha
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#283292",
    paddingHorizontal: 28,
    justifyContent: "center",
  },

  logoArea: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    gap: 12,
  },

  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },

  logoTitle: {
    color: "#FFF",
    fontSize: 19,
    fontWeight: "700",
  },

  logoSubtitle: {
    color: "#E2E6FF",
    fontSize: 14,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 32,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#06142E",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#667085",
    textAlign: "center",
    marginBottom: 34,
  },

  label: {
    fontSize: 15,
    color: "#17233D",
    fontWeight: "700",
    marginBottom: 12,
  },

  accessRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },

  accessButton: {
    flex: 1,
    height: 96,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: "#DDE1EA",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  accessButtonActive: {
    backgroundColor: "#EEF5FF",
    borderColor: "#202892",
  },

  accessText: {
    fontSize: 14,
    color: "#17233D",
  },

  accessTextActive: {
    color: "#202892",
    fontWeight: "600",
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#DDE1EA",
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#101828",
    marginBottom: 24,
  },

  passwordBox: {
    height: 50,
    borderWidth: 1,
    borderColor: "#DDE1EA",
    borderRadius: 10,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: "#101828",
  },

  loginButton: {
    height: 48,
    backgroundColor: "#252B91",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 26,
  },

  loginButtonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "700",
  },

  forgotText: {
    color: "#202892",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 14,
  },

  registerText: {
    color: "#17233D",
    textAlign: "center",
    fontSize: 14,
  },

  registerBold: {
    fontWeight: "700",
  },

  demoBox: {
    marginTop: 24,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 12,
    padding: 18,
  },

  demoTitle: {
    color: "#FFF",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 14,
  },

  demoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  demoText: {
    color: "#EEF2FF",
    fontSize: 12,
  },

  demoBold: {
    fontWeight: "700",
  },
});
import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert,
} from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Sucesso", "Login realizado!");
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={{ fontSize: 36 }}>🍴</Text>
            </View>
            <Text style={styles.appName}>FilApp</Text>
            <Text style={styles.appSlogan}>PEÇA. PAGUE. RETIRE.</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.title}>Bem-vindo de volta!</Text>
            <Text style={styles.subtitle}>Faça login para continuar</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                style={styles.input}
                placeholder="seu@email.com"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.passwordRow}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="••••••••"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  onSubmitEditing={handleLogin}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                  <Text style={{ fontSize: 18 }}>{showPassword ? "🙈" : "👁️"}</Text>
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity onPress={() => router.push("/auth/forgot-password")} style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Esqueceu a senha?</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.7 }]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Entrar</Text>}
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 24 }}>
            <Text style={{ color: "#687076", fontSize: 14 }}>Não tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.push("/auth/register")}> 
              <Text style={{ color: "#FF6B00", fontSize: 14, fontWeight: "bold" }}>Criar conta</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF5E6" },
  scrollContent: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 24, paddingVertical: 40 },
  logoContainer: { alignItems: "center", marginBottom: 32 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#FF6B00", alignItems: "center", justifyContent: "center", marginBottom: 12, elevation: 6 },
  appName: { fontSize: 32, fontWeight: "bold", color: "#FF6B00", letterSpacing: 2 },
  appSlogan: { fontSize: 12, color: "#687076", letterSpacing: 3, marginTop: 4 },
  card: { backgroundColor: "#FFF", borderRadius: 20, padding: 24, elevation: 4 },
  title: { fontSize: 22, fontWeight: "bold", color: "#1A1A1A", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#687076", marginBottom: 24 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#1A1A1A", marginBottom: 6 },
  input: { height: 50, borderWidth: 1.5, borderColor: "#E5E7EB", borderRadius: 12, paddingHorizontal: 16, fontSize: 15, color: "#1A1A1A", backgroundColor: "#FAFAFA" },
  passwordRow: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderColor: "#E5E7EB", borderRadius: 12, backgroundColor: "#FAFAFA" },
  passwordInput: { flex: 1, height: 50, paddingHorizontal: 16, fontSize: 15, color: "#1A1A1A" },
  eyeBtn: { paddingHorizontal: 14, height: 50, justifyContent: "center" },
  forgotBtn: { alignSelf: "flex-end", marginBottom: 24, marginTop: 4 },
  forgotText: { fontSize: 13, color: "#FF6B00", fontWeight: "600" },
  button: { height: 52, backgroundColor: "#FF6B00", borderRadius: 14, alignItems: "center", justifyContent: "center", elevation: 5 },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});

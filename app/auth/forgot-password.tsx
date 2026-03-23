import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [sent, setSent] = useState<boolean>(false);

  const handleSend = () => {
    if (!email) {
      Alert.alert("Atenção", "Digite seu e-mail para continuar.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("E-mail inválido", "Digite um endereço de e-mail válido.");
      return;
    }

    setLoading(true);

    // Simula envio — substitua pela lógica real
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  // Tela de confirmação após envio
  if (sent) {
    return (
      <View style={styles.successContainer}>
        <View style={styles.successIcon}>
          <Text style={styles.successEmoji}>📧</Text>
        </View>
        <Text style={styles.successTitle}>E-mail enviado!</Text>
        <Text style={styles.successMessage}>
          Enviamos as instruções de recuperação para:
        </Text>
        <Text style={styles.successEmail}>{email}</Text>
        <Text style={styles.successHint}>
          Verifique sua caixa de entrada e a pasta de spam.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("login")}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Voltar ao login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setSent(false)} style={styles.resendBtn}>
          <Text style={styles.resendText}>Reenviar e-mail</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Cabeçalho */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backIcon}>← Voltar</Text>
            </TouchableOpacity>
            <View style={styles.iconContainer}>
              <Text style={styles.lockEmoji}>🔒</Text>
            </View>
            <Text style={styles.title}>Esqueceu a senha?</Text>
            <Text style={styles.subtitle}>
              Sem problema! Digite seu e-mail e enviaremos as instruções para
              redefinir sua senha.
            </Text>
          </View>

          {/* Formulário */}
          <View style={styles.card}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>E-mail cadastrado</Text>
              <TextInput
                style={styles.input}
                placeholder="seu@email.com"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleSend}
              />
            </View>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSend}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Enviar instruções</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Link Login */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Lembrou a senha? </Text>
          <TouchableOpacity onPress={() => router.replace("login")}> 
              <Text style={styles.footerLink}>Fazer login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5E6",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  backBtn: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    marginBottom: 20,
  },
  backIcon: {
    fontSize: 15,
    color: "#FF6B00",
    fontWeight: "600",
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFF0E0",
    borderWidth: 2,
    borderColor: "#FF6B00",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  lockEmoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#687076",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 6,
  },
  input: {
    height: 50,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#1A1A1A",
    backgroundColor: "#FAFAFA",
  },
  button: {
    height: 52,
    backgroundColor: "#FF6B00",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF6B00",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: "#687076",
  },
  footerLink: {
    fontSize: 14,
    color: "#FF6B00",
    fontWeight: "bold",
  },
  // Tela de sucesso
  successContainer: {
    flex: 1,
    backgroundColor: "#FFF5E6",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFF0E0",
    borderWidth: 2,
    borderColor: "#FF6B00",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  successEmoji: {
    fontSize: 48,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 15,
    color: "#687076",
    textAlign: "center",
    marginBottom: 6,
  },
  successEmail: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#FF6B00",
    marginBottom: 16,
  },
  successHint: {
    fontSize: 13,
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 32,
  },
  resendBtn: {
    marginTop: 16,
    padding: 8,
  },
  resendText: {
    fontSize: 14,
    color: "#FF6B00",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

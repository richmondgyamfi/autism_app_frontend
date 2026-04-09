import Icon from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import {
  Clipboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const PURPLE = "#5E4BB6";

// ─── Data (icon = MaterialIcons name, iconColor for phrases) ─────────────────

const phrases = [
  { icon: "check-circle", iconColor: "#22c55e", label: "Yes / OK" },
  { icon: "cancel", iconColor: "#ef4444", label: "No / Stop" },
  { icon: "pan-tool", iconColor: "#f97316", label: "Help" },
  { icon: "water-drop", iconColor: "#60a5fa", label: "Drink" },
  { icon: "restaurant", iconColor: "#eab308", label: "Hungry" },
  { icon: "king-bed", iconColor: "#a78bfa", label: "Rest" },
];

// const navItems = [
//   { icon: "home", label: "Home", active: false },
//   { icon: "chat", label: "Social", active: true },
//   { icon: "task-alt", label: "Tasks", active: false },
//   { icon: "notifications", label: "Alerts", active: false },
// ];

export default function SensePathSocial() {
  const [text, setText] = useState("");
  const [activePhrase, setActivePhrase] = useState(null);

  const handlePhrasePress = (phrase) => {
    setActivePhrase(phrase.label);
    setText((prev) => (prev ? prev + " " + phrase.label : phrase.label));
    setTimeout(() => setActivePhrase(null), 300);
  };

  const handleCopy = () => {
    if (text) Clipboard.setString(text);
  };

  const handleSpeak = () => {
    if (!text.trim()) return;
    if (Platform.OS === "web" && window.speechSynthesis) {
      const utterance = new window.SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
    // For native: import * as Speech from "expo-speech"; Speech.speak(text);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F7FF" />

      {/* Status Bar Row */}
      <View style={styles.statusBar}>
        <Text style={styles.statusText}>9:41</Text>
        <View style={styles.statusIcons}>
          <Icon name="signal-cellular-alt" size={14} color="#374151" />
          <Icon name="wifi" size={14} color="#374151" />
          <Icon name="battery-full" size={14} color="#374151" />
        </View>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Icon name="hub" size={20} color="#fff" />
            </View>
            <View>
              <Text style={styles.brandName}>SensePath AI</Text>
              <Text style={styles.brandSub}>AI-Driven Pathways</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.avatarBtn}>
            <Icon name="person" size={20} color={PURPLE} />
          </TouchableOpacity>
        </View>

        <View style={styles.titleRow}>
          <TouchableOpacity style={styles.backBtn}>
            <Icon name="arrow-back" size={22} color={PURPLE} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Social & Communication</Text>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Action Buttons */}
        <View style={styles.topBtnRow}>
          <TouchableOpacity
            style={[styles.topBtn, styles.topBtnBlue]}
            activeOpacity={0.8}
          >
            <View style={styles.topBtnIconBlue}>
              <Icon name="mic" size={24} color="#fff" />
            </View>
            <Text style={styles.topBtnLabelBlue}>Speech to Text</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.topBtn, styles.topBtnPurple]}
            activeOpacity={0.8}
          >
            <View style={styles.topBtnIconPurple}>
              <Icon name="grid-view" size={24} color="#fff" />
            </View>
            <Text style={styles.topBtnLabelPurple}>AAC Visuals</Text>
          </TouchableOpacity>
        </View>

        {/* Common Phrases */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Common Phrases</Text>
            <TouchableOpacity>
              <Text style={styles.editLink}>Edit Board</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.phrasesGrid}>
            {phrases.map((phrase) => {
              const isActive = activePhrase === phrase.label;
              return (
                <TouchableOpacity
                  key={phrase.label}
                  style={[styles.phraseBtn, isActive && styles.phraseBtnActive]}
                  onPress={() => handlePhrasePress(phrase)}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={phrase.icon}
                    size={28}
                    color={isActive ? "#fff" : phrase.iconColor}
                  />
                  <Text
                    style={[
                      styles.phraseLabel,
                      isActive && styles.phraseLabelActive,
                    ]}
                  >
                    {phrase.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Conversation Assistant */}
        <View style={styles.assistantCard}>
          <Text style={styles.assistantTitle}>Conversation Assistant</Text>
          <Text style={styles.assistantDesc}>
            Let AI help you draft a response or understand social cues in this
            chat.
          </Text>
          <TouchableOpacity style={styles.assistantBtn} activeOpacity={0.85}>
            <Icon name="auto-awesome" size={14} color={PURPLE} />
            <Text style={styles.assistantBtnText}>Start AI Analysis</Text>
          </TouchableOpacity>
          <View style={styles.deco1} />
          <View style={styles.deco2} />
        </View>

        {/* Quick Text Builder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Text Builder</Text>
          <View style={styles.textCard}>
            <TextInput
              style={styles.textInput}
              value={text}
              onChangeText={setText}
              placeholder="Type or select symbols above to build a sentence..."
              placeholderTextColor="#9ca3af"
              multiline
              textAlignVertical="top"
            />
            <View style={styles.textActions}>
              <TouchableOpacity style={styles.iconAction} onPress={handleSpeak}>
                <Icon name="volume-up" size={22} color={PURPLE} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconAction} onPress={handleCopy}>
                <Icon name="content-copy" size={22} color={PURPLE} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.speakBtn}
                onPress={handleSpeak}
                activeOpacity={0.85}
              >
                <Text style={styles.speakBtnText}>Speak</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      {/* <View style={styles.bottomNav}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.navItem}
            activeOpacity={0.7}
          >
            <Icon
              name={item.icon}
              size={24}
              color={item.active ? PURPLE : "#9ca3af"}
            />
            <Text
              style={[styles.navLabel, item.active && styles.navLabelActive]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F7FF",
  },
  statusBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 6,
    paddingBottom: 2,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
  },
  statusIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 8,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: PURPLE,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 18,
  },
  brandSub: {
    fontSize: 9,
    color: "#9ca3af",
  },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  backBtn: {
    padding: 4,
  },
  backArrow: {
    fontSize: 20,
    color: PURPLE,
    fontWeight: "600",
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 90,
    gap: 18,
  },
  topBtnRow: {
    flexDirection: "row",
    gap: 14,
    marginTop: 4,
  },
  topBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 24,
    alignItems: "center",
    gap: 8,
  },
  topBtnBlue: {
    backgroundColor: "#eff6ff",
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  topBtnPurple: {
    backgroundColor: "#faf5ff",
    borderWidth: 1,
    borderColor: "#ede9fe",
  },
  topBtnIconBlue: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
  },
  topBtnIconPurple: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: PURPLE,
    alignItems: "center",
    justifyContent: "center",
  },
  topBtnLabelBlue: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1e3a5f",
  },
  topBtnLabelPurple: {
    fontSize: 12,
    fontWeight: "600",
    color: "#3b0764",
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#374151",
  },
  editLink: {
    fontSize: 11,
    fontWeight: "700",
    color: PURPLE,
  },
  phrasesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  phraseBtn: {
    width: "30%",
    aspectRatio: 1,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  phraseBtnActive: {
    backgroundColor: PURPLE,
    borderColor: PURPLE,
  },
  phraseLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  phraseLabelActive: {
    color: "white",
  },
  assistantCard: {
    padding: 20,
    borderRadius: 26,
    backgroundColor: PURPLE,
    overflow: "hidden",
  },
  assistantTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "white",
    marginBottom: 6,
  },
  assistantDesc: {
    fontSize: 11,
    color: "rgba(255,255,255,0.8)",
    lineHeight: 17,
  },
  assistantBtn: {
    marginTop: 12,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  assistantBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: PURPLE,
  },
  deco1: {
    position: "absolute",
    right: -16,
    bottom: -16,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  deco2: {
    position: "absolute",
    right: 20,
    bottom: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  textCard: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#f3f4f6",
  },
  textInput: {
    fontSize: 13,
    color: "#374151",
    height: 64,
  },
  textActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f9fafb",
  },
  iconAction: {
    padding: 6,
  },
  speakBtn: {
    backgroundColor: PURPLE,
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 12,
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  speakBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "white",
  },
  bottomNav: {
    height: 72,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderTopWidth: 1,
    borderTopColor: "rgba(229,231,235,0.6)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  navItem: {
    alignItems: "center",
    gap: 3,
  },
  navLabel: {
    fontSize: 9,
    fontWeight: "600",
    color: "#9ca3af",
  },
  navLabelActive: {
    color: PURPLE,
  },
});

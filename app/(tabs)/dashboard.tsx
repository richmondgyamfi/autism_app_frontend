import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialIcons";
// ─── Types ───────────────────────────────────────────────────────────────────
const PURPLE = "#5E4BB6";

interface CardProps {
  color: string;
  icon: string;
  title: string;
  subtitle: string;
  buttonColor: string;
}

interface NavItemProps {
  icon: string;
  label: string;
  active?: boolean;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

const Card: React.FC<CardProps> = ({
  color,
  icon,
  title,
  subtitle,
  buttonColor,
}) => (
  <View style={[styles.card, { backgroundColor: color }]}>
    <View>
      <View style={styles.iconBox}>
        <Icon name={icon} size={20} color="#333" />
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </View>

    <TouchableOpacity style={[styles.button, { backgroundColor: buttonColor }]}>
      <Text style={styles.buttonText}>Start</Text>
    </TouchableOpacity>
  </View>
);

// const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false }) => (
//   <TouchableOpacity style={styles.navItem}>
//     <Icon name={icon} size={22} color={active ? "#5E4BB6" : "#999"} />
//     <Text style={[styles.navText, active && { color: "#5E4BB6" }]}>
//       {label}
//     </Text>
//   </TouchableOpacity>
// );

// ─── Card data ────────────────────────────────────────────────────────────────

const CARDS: CardProps[] = [
  {
    color: "#EEECFB",
    icon: "chat",
    title: "Social & Communication",
    subtitle: "Speech-to-Text & AAC Tools",
    buttonColor: "#5E4BB6",
  },
  {
    color: "#EAF5ED",
    icon: "calendar-today",
    title: "Routine & Planning",
    subtitle: "Tasks & Daily Schedules",
    buttonColor: "#16a34a",
  },
  {
    color: "#FDEEEE",
    icon: "favorite",
    title: "Emotional Support",
    subtitle: "Calming Tools & Coping Aids",
    buttonColor: "#e11d48",
  },
  {
    color: "#EBF1FF",
    icon: "headset",
    title: "Sensory Regulation",
    subtitle: "Noise - Light Regulating",
    buttonColor: "#2563eb",
  },
  {
    color: "#FFF4EC",
    icon: "security",
    title: "Safety & Independence",
    subtitle: "Alerts & Navigation Help",
    buttonColor: "#ea580c",
  },
  {
    color: "#E6F7F7",
    icon: "people",
    title: "Caregiver Collaboration",
    subtitle: "Shared Progress Tracking",
    buttonColor: "#0d9488",
  },
];

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function HomeScreen(): React.JSX.Element {
  const router = useRouter();
  const logout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/(auth)/login");
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <TouchableOpacity onPress={logout}>
              <Icon name="logout" size={20} color={PURPLE} />
              {/* <Text style={styles.footerLink}>Logout</Text> */}
            </TouchableOpacity>
          </View>
          <View style={styles.logoRow}>
            <View>
              <Text>Dashboard</Text>
            </View>
            <View style={styles.logoBox}>
              <Icon name="hub" size={28} color="#5E4BB6" />
            </View>

            <View>
              <Text style={styles.title}>
                <Text style={{ color: "#5E4BB6" }}>JBB</Text> SensePath{" "}
                <Text style={{ color: "orange" }}>AI</Text>
              </Text>
              <Text style={styles.subtitle}>
                AI-Driven Pathways for Neurodiverse Minds
              </Text>
            </View>

            <View style={styles.titleRow}>
              <TouchableOpacity style={styles.backBtn}>
                <Icon name="arrow-back" size={22} color={PURPLE} />
              </TouchableOpacity>
              <Text style={styles.pageTitle}>Dashboard</Text>
            </View>
          </View>

          {/* Greeting */}
          <View style={styles.greetingBox}>
            <View>
              <Text style={styles.greeting}>Good morning, Alex!</Text>
              <Text style={styles.greetingSub}>Ready to start your day?</Text>
            </View>

            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNZdW9K-aEW4-Qj25O4VMFUstV3xu_ojlemzbGMfFEz2RB5-y0_EPzft9A4Z-TF0_kVUExZ4oTaEiHGwAQJRtz3hTx98X5gPMU_0EKOBlL_eWLsPJmgi1_-Lm8NEW-TXP_DdhZRYJueKTlVncBjHA9p_UjhMplArtTZV_eb8VSYvPCqfrNMqzoAZv_YTNLnhxHwvXsPfgvIKUVw4Z67IxmFSXGUIa33AptGb9utQKKNZ-FLUYJvJoeZmViHIPyJXpMlTmnKMulrvo6",
              }}
              style={styles.avatar}
            />
          </View>

          {/* Banner */}
          <View style={styles.banner}>
            <View style={styles.bannerContent}>
              <Icon name="accessibility" size={20} color="#fff" />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.bannerTitle}>Accessibility Support</Text>
                <Text style={styles.bannerSub}>
                  Personalized tools at your fingertips
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* GRID */}
        <View style={styles.grid}>
          {CARDS.map((card) => (
            <Card key={card.title} {...card} />
          ))}
        </View>
      </ScrollView>

      {/* BOTTOM NAV */}
      {/* <View style={styles.nav}>
        <NavItem icon="home" label="Home" active />
        <NavItem icon="task-alt" label="Tasks" />
        <NavItem icon="notifications" label="Alerts" />
        <NavItem icon="settings" label="Settings" />
      </View> */}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  text: { color: "#fff", fontWeight: "bold" },

  container: {
    flex: 1,
    backgroundColor: "#F8F7FF",
  },
  header: {
    padding: 20,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  logoBox: {
    width: 45,
    height: 45,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 10,
    color: "#777",
  },
  greetingBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 20,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "bold",
  },
  greetingSub: {
    fontSize: 12,
    color: "#777",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  backBtn: {
    padding: 4,
  },
  footerLink: {
    textAlign: "right",
    color: "#6347b5",
    marginTop: 10,
  },
  banner: {
    backgroundColor: "#5E4BB6",
    padding: 15,
    borderRadius: 20,
  },
  bannerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  bannerTitle: {
    color: "#fff",
    fontWeight: "bold",
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  bannerSub: {
    color: "#ddd",
    fontSize: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  card: {
    width: "48%",
    height: 170,
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    justifyContent: "space-between",
  },
  iconBox: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#ffffff88",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 13,
  },
  cardSubtitle: {
    fontSize: 10,
    color: "#555",
  },
  button: {
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    backgroundColor: "#fff",
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 10,
    color: "#999",
  },
});

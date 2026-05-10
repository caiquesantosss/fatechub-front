import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";

export default function Home() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FatecHub</Text>
          <Text style={styles.welcome}>Bem-vindo, João Silva</Text>
        </View>

        <View style={styles.headerIcons}>
          <View style={styles.iconCircle}>
            <Ionicons name="notifications-outline" size={20} color="#1E3A8A" />
            <View style={styles.redDot} />
          </View>

          <View style={styles.iconCircle}>
            <Ionicons name="person-outline" size={20} color="#1E3A8A" />
          </View>
        </View>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.profileTitle}>Perfil Acadêmico</Text>

        <View style={styles.row}>
          <Text style={styles.profileLabel}>Coeficiente de Rendimento</Text>
          <Text style={styles.profileValue}>8.9</Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={[styles.progressFill, { width: "89%" }]} />
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>PP</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>PR</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>PPI</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.sectionTitleRow}>
          <Ionicons name="trending-up-outline" size={16} color="#1E40AF" />
          <Text style={styles.sectionTitle}>Evolução Acadêmica</Text>
        </View>

        <AcademicChart />
      </View>

      <View style={styles.sectionTitleRow}>
        <Ionicons name="notifications-outline" size={17} color="#1E40AF" />
        <Text style={styles.sectionTitle}>Notificações Recentes</Text>
      </View>

      <NotificationCard
        icon="checkmark-circle-outline"
        iconColor="#16A34A"
        title="Nota publicada - Algoritmos"
        description="Sua nota foi publicada: 9.5"
        time="2h atrás"
      />

      <NotificationCard
        icon="alert-circle-outline"
        iconColor="#F59E0B"
        title="Lembrete - Entrega de trabalho"
        description="Engenharia de Software - Prazo: 22/03"
        time="5h atrás"
      />

      <NotificationCard
        icon="time-outline"
        iconColor="#2563EB"
        title="Nova aula disponível"
        description="Banco de Dados - Aula 08"
        time="1d atrás"
      />

      <Text style={styles.quickTitle}>Acesso Rápido</Text>

      <View style={styles.quickRow}>
        <QuickAccess icon="document-text-outline" title="Minhas Notas" />
        <QuickAccess icon="book-outline" title="Materiais" />
      </View>
    </ScrollView>
  );
}

function AcademicChart() {
  const points = "45,92 90,84 135,88 180,78 225,72";

  return (
    <View style={styles.chartBox}>
      <Svg width="100%" height="160" viewBox="0 0 260 160">
        {[20, 55, 90, 125].map((y) => (
          <Line
            key={y}
            x1="35"
            y1={y}
            x2="240"
            y2={y}
            stroke="#E5E7EB"
            strokeWidth="1"
            strokeDasharray="4"
          />
        ))}

        {[45, 90, 135, 180, 225].map((x) => (
          <Line
            key={x}
            x1={x}
            y1="20"
            x2={x}
            y2="125"
            stroke="#E5E7EB"
            strokeWidth="1"
            strokeDasharray="4"
          />
        ))}

        <Line x1="35" y1="20" x2="35" y2="125" stroke="#9CA3AF" />
        <Line x1="35" y1="125" x2="240" y2="125" stroke="#9CA3AF" />

        <SvgText x="20" y="24" fontSize="9" fill="#6B7280">10</SvgText>
        <SvgText x="24" y="59" fontSize="9" fill="#6B7280">6</SvgText>
        <SvgText x="24" y="94" fontSize="9" fill="#6B7280">3</SvgText>
        <SvgText x="26" y="128" fontSize="9" fill="#6B7280">0</SvgText>

        <Polyline points={points} fill="none" stroke="#1E40AF" strokeWidth="3" />

        {[["45", "92"], ["90", "84"], ["135", "88"], ["180", "78"], ["225", "72"]].map(
          ([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#1E40AF" />
          )
        )}

        {["Fev", "Mar", "Abr", "Mai", "Jun"].map((month, index) => (
          <SvgText
            key={month}
            x={42 + index * 45}
            y="145"
            fontSize="9"
            fill="#6B7280"
            textAnchor="middle"
          >
            {month}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}

function NotificationCard({
  icon,
  iconColor,
  title,
  description,
  time,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  title: string;
  description: string;
  time: string;
}) {
  return (
    <View style={styles.notificationCard}>
      <Ionicons name={icon} size={22} color={iconColor} />

      <View>
        <Text style={styles.notificationTitle}>{title}</Text>
        <Text style={styles.notificationDescription}>{description}</Text>
        <Text style={styles.notificationTime}>{time}</Text>
      </View>
    </View>
  );
}

function QuickAccess({
  icon,
  title,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
}) {
  return (
    <View style={styles.quickCard}>
      <View style={styles.quickIcon}>
        <Ionicons name={icon} size={28} color="#1E40AF" />
      </View>

      <Text style={styles.quickText}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 110,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1E3A8A",
  },

  welcome: {
    fontSize: 12,
    color: "#111827",
    marginTop: 2,
  },

  headerIcons: {
    flexDirection: "row",
    gap: 10,
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  redDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "red",
    position: "absolute",
    top: 6,
    right: 7,
  },

  profileCard: {
    backgroundColor: "#2446A8",
    borderRadius: 10,
    padding: 20,
    marginTop: 22,
    elevation: 4,
  },

  profileTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 34,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  profileLabel: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "700",
  },

  profileValue: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "900",
  },

  progressContainer: {
    height: 7,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 10,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#020617",
    borderRadius: 999,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 28,
  },

  statBox: {
    alignItems: "center",
  },

  statNumber: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "900",
  },

  statLabel: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 18,
    marginTop: 24,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 24,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 16,
    color: "#020617",
    fontWeight: "700",
  },

  chartBox: {
    marginTop: 10,
    alignItems: "center",
  },

  notificationCard: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },

  notificationTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },

  notificationDescription: {
    fontSize: 11,
    color: "#334155",
    marginTop: 4,
  },

  notificationTime: {
    fontSize: 10,
    color: "#64748B",
    marginTop: 5,
  },

  quickTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#020617",
    marginTop: 16,
    marginBottom: 12,
  },

  quickRow: {
    flexDirection: "row",
    gap: 12,
  },

  quickCard: {
    flex: 1,
    height: 120,
    backgroundColor: "#FFF",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  quickText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0F172A",
  },
});
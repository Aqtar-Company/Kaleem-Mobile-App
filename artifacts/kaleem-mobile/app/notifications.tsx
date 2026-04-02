import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const NOTIFICATIONS = [
  { id: "1", title: "تذكير بجلستك", body: "جلستك مع د. محمد الشريف غداً الساعة 10:00 ص", time: "منذ ساعة", icon: "calendar", read: false },
  { id: "2", title: "تم قبول الحجز", body: "تم تأكيد حجزك مع أ. سارة القحطاني بنجاح", time: "منذ 3 ساعات", icon: "check-circle", read: false },
  { id: "3", title: "رسالة من كليم AI", body: "هل تريد متابعة جلستك السابقة؟", time: "أمس", icon: "cpu", read: true },
  { id: "4", title: "شحن المحفظة", body: "تمت إضافة $75 لمحفظتك بنجاح", time: "أمس", icon: "credit-card", read: true },
  { id: "5", title: "مستشار جديد", body: "انضم مستشار جديد في خدمة مستقر", time: "قبل يومين", icon: "user-plus", read: true },
];

export default function NotificationsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPadding + 16, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={{ width: 36 }} />
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>الإشعارات</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-right" size={24} color={colors.foreground} />
        </TouchableOpacity>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 100 : 80 }}
        showsVerticalScrollIndicator={false}
      >
        {NOTIFICATIONS.map((notif) => (
          <TouchableOpacity
            key={notif.id}
            style={[
              styles.notifRow,
              {
                backgroundColor: notif.read ? colors.background : colors.secondary,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.notifTime, { color: colors.mutedForeground }]}>{notif.time}</Text>
            <View style={styles.notifContent}>
              <Text style={[styles.notifTitle, { color: colors.foreground }]}>{notif.title}</Text>
              <Text style={[styles.notifBody, { color: colors.mutedForeground }]}>{notif.body}</Text>
            </View>
            <View style={[styles.notifIcon, { backgroundColor: colors.primary + "18" }]}>
              <Feather name={notif.icon as keyof typeof Feather.glyphMap} size={20} color={colors.primary} />
              {!notif.read && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 20, fontWeight: "700", fontFamily: "Inter_700Bold" },
  notifRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    gap: 14,
  },
  notifIcon: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", position: "relative" },
  unreadDot: { position: "absolute", top: 2, right: 2, width: 10, height: 10, borderRadius: 5 },
  notifContent: { flex: 1, alignItems: "flex-end" },
  notifTitle: { fontSize: 14, fontWeight: "600", fontFamily: "Inter_600SemiBold", marginBottom: 3 },
  notifBody: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "right", lineHeight: 18 },
  notifTime: { fontSize: 11, fontFamily: "Inter_400Regular" },
});

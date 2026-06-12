import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function OrderTrackingScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0B1330" />
        </TouchableOpacity>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.title}>Order Status Tracking</Text>
        <Text style={styles.orderNumber}>#012</Text>

        {/* Status */}
        <View style={styles.statusSection}>
          <Text style={styles.statusText}>Processing...</Text>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timeline}>
          {/* Step 1 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <Text style={styles.timelineTime}>9:30 AM</Text>
            </View>
            <View style={styles.timelineCenter}>
              <View style={styles.timelineCircleFilled} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Order Placed</Text>
              <Text style={styles.timelineDescription}>
                Your custom design was received and sent to production.
              </Text>
            </View>
          </View>

          {/* Step 2 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <Text style={styles.timelineTime}>10:30 AM</Text>
            </View>
            <View style={styles.timelineCenter}>
              <View style={styles.timelineCircleFilled} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Design Verified</Text>
              <Text style={styles.timelineDescription}>
                Our team confirmed your customization details.
              </Text>
            </View>
          </View>

          {/* Step 3 - Active */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <Text style={[styles.timelineTime, styles.timelineTimeActive]}>ACTIVE</Text>
            </View>
            <View style={styles.timelineCenter}>
              <View style={styles.timelineCircleActive} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={[styles.timelineTitle, styles.timelineTitleActive]}>Processing</Text>
              <Text style={styles.timelineDescription}>
                Your branding kit is being finalized. Track your customization details here.
              </Text>
            </View>
          </View>

          {/* Step 4 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <Text style={styles.timelineTime}>TBD</Text>
            </View>
            <View style={styles.timelineCenter}>
              <View style={styles.timelineCircleEmpty} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Out for Delivery</Text>
              <Text style={styles.timelineDescription}>
                A trusted courier will begin delivery soon.
              </Text>
            </View>
          </View>

          {/* Step 5 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <Text style={styles.timelineTime}>TBD</Text>
            </View>
            <View style={styles.timelineCenter}>
              <View style={styles.timelineCircleEmpty} />
            </View>
            <View style={styles.timelineRight}>
              <Text style={styles.timelineTitle}>Delivered</Text>
              <Text style={styles.timelineDescription}>
                Thank you for your patience!
              </Text>
            </View>
          </View>
        </View>

        {/* Need Help */}
        <View style={styles.helpSection}>
          <TouchableOpacity>
            <Text style={styles.helpText}>Need Help?</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    padding: 4,
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 5,
  },
  orderNumber: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
  },
  statusSection: {
    marginBottom: 40,
  },
  statusText: {
    fontSize: 14,
    color: "#999",
    marginBottom: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: "#E0E0E0",
    borderRadius: 2,
  },
  progressFill: {
    width: "60%",
    height: "100%",
    backgroundColor: "#0B1330",
    borderRadius: 2,
  },
  timeline: {
    marginBottom: 40,
  },
  timelineItem: {
    flexDirection: "row",
    marginBottom: 30,
  },
  timelineLeft: {
    width: 60,
    justifyContent: "flex-start",
  },
  timelineTime: {
    fontSize: 12,
    color: "#999",
  },
  timelineTimeActive: {
    color: "#0B1330",
    fontWeight: "bold",
  },
  timelineCenter: {
    width: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  timelineCircleFilled: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#0B1330",
  },
  timelineCircleActive: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#0B1330",
  },
  timelineCircleEmpty: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
  },
  timelineRight: {
    flex: 1,
    paddingLeft: 15,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0B1330",
    marginBottom: 5,
  },
  timelineTitleActive: {
    fontWeight: "bold",
  },
  timelineDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  helpSection: {
    alignItems: "flex-end",
  },
  helpText: {
    fontSize: 14,
    color: "#B08D6B",
    fontWeight: "600",
  },
});

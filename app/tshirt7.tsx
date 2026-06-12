import React, { useState, useRef, useEffect } from "react";
import {
  Alert,
  Animated,
  Easing,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useCart } from "../context/CartContext";
import * as DocumentPicker from "expo-document-picker";

export default function CustomizeTshirtScreen() {

  const { addItem } = useCart();
  
  const handleAddToCart = () => {
    addItem({
      id: Date.now().toString(),
      name: "Oversized T-Shirt",
      priceNumber: "RWF 12,000",
      image: require("../assets/images/tshirt12.png"),
      size: selectedSize,
    });

    alert("Added to cart!");
  };

  const [selectedColor, setSelectedColor] = useState("#FFFFFF");
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedPosition, setSelectedPosition] = useState("Front");
  const [selectedFabric, setSelectedFabric] = useState("Cotton");
  const [quantity, setQuantity] = useState(1);
  const [is3dMode, setIs3dMode] = useState(false);
  const [currentSideIndex, setCurrentSideIndex] = useState(0);
  const [uploadedFileName, setUploadedFileName] = useState(null);
  const [rotation, setRotation] = useState(0);

  const spinAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const autoSpinRef = useRef(null);

  const colors = [
    "#FFFFFF", "#000000", "#0B3CBA", "#7A828A",
    "#B08D6B", "#FFCC00", "#1E293B", "#881B1B"
  ];
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const positions = ["Back", "Front", "Sleeves"];
  const fabrics = ["Polyester", "Cotton", "Polycotton"];
  const sideLabels = { 0: "Front", 1: "Side", 2: "Back" };

  useEffect(() => {
    if (is3dMode) {
      startAutoSpin();
    } else {
      stopAutoSpin();
      Animated.parallel([
        Animated.spring(spinAnim, {
          toValue: 0,
          useNativeDriver: true,
          friction: 6,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]).start();
      setCurrentSideIndex(0);
    }
    return () => stopAutoSpin();
  }, [is3dMode]);

  const startAutoSpin = () => {
    spinAnim.setValue(0);
    scaleAnim.setValue(1);

    const spinOnce = (toValue) =>
      Animated.parallel([
        Animated.timing(spinAnim, {
          toValue,
          duration: 900,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 0.82,
            duration: 450,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 450,
            useNativeDriver: true,
          }),
        ]),
      ]);

    autoSpinRef.current = Animated.loop(
      Animated.sequence([
        spinOnce(1),
        Animated.delay(800),
        spinOnce(2),
        Animated.delay(800),
        spinOnce(3),
        Animated.delay(800),
      ])
    );
    autoSpinRef.current.start();

    spinAnim.addListener(({ value }) => {
      const idx = Math.round(value) % 3;
      setCurrentSideIndex(idx);
    });
  };

  const stopAutoSpin = () => {
    if (autoSpinRef.current) {
      autoSpinRef.current.stop();
      autoSpinRef.current = null;
    }
    spinAnim.removeAllListeners();
  };

  const handleRotate = () => setRotation(prev => (prev + 90) % 360);

  const rotateY = spinAnim.interpolate({
    inputRange: [0, 0.5, 1, 1.5, 2, 2.5, 3],
    outputRange: ["0deg", "-90deg", "-180deg", "-270deg", "-360deg", "-450deg", "-540deg"],
  });

  const imageOpacity = spinAnim.interpolate({
    inputRange: [0, 0.38, 0.5, 0.62, 1, 1.38, 1.5, 1.62, 2, 2.38, 2.5, 2.62, 3],
    outputRange: [1, 0.15, 0, 0.15, 1, 0.15, 0, 0.15, 1, 0.15, 0, 0.15, 1],
  });

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "image/*",
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setUploadedFileName(file.name);
        Alert.alert("Success", `Uploaded: ${file.name}`);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to access device documents.");
    }
  };

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconPad}>
            <Ionicons name="arrow-back" size={24} color="#0B1330" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Customize jumpsuit</Text>
          <TouchableOpacity style={styles.iconPad}>
            <Ionicons name="bookmark-outline" size={24} color="#0B1330" />
          </TouchableOpacity>
        </View>

        {/* Preview */}
        <View style={[styles.previewContainer, is3dMode && styles.previewContainerActive]}>

          <Animated.View
            style={[
              styles.tshirtAnimWrapper,
              {
                transform: [
                  { perspective: 900 },
                  { rotateY: is3dMode ? rotateY : "0deg" },
                  { scale: is3dMode ? scaleAnim : 1 },
                  { rotate: `${rotation}deg` },
                ],
                opacity: is3dMode ? imageOpacity : 1,
              },
            ]}
          >
            <Image
              source={require("../assets/images/constractor11.png")}
              style={[styles.tshirtImage, { tintColor: selectedColor }]}
              resizeMode="contain"
            />
          </Animated.View>

          {/* Side badge */}
          {is3dMode && (
            <View style={styles.sideLabelBadge}>
              <Text style={styles.sideLabelText}>{sideLabels[currentSideIndex]}</Text>
            </View>
          )}

          {/* Floating tools */}
          <View style={styles.floatingTools}>
            <TouchableOpacity
              style={[styles.toolCircle, is3dMode && styles.toolCircleActive]}
              onPress={() => setIs3dMode(!is3dMode)}
            >
              <Text style={[styles.tool3dText, is3dMode && styles.textActive]}>3D</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCircle} onPress={handleRotate}>
              <Ionicons name="refresh" size={20} color="#0B1330" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCircle}>
              <Ionicons name="add-circle-outline" size={20} color="#0B1330" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCircle}>
              <Ionicons name="remove-circle-outline" size={20} color="#0B1330" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolCircle}>
              <Ionicons name="arrow-redo-outline" size={20} color="#0B1330" />
            </TouchableOpacity>
          </View>

          {/* Dots */}
          <View style={styles.dotsRow}>
            {[0, 1, 2].map((i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  (is3dMode ? currentSideIndex === i : i === 0) && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Color */}
        <Text style={styles.sectionTitle}>Color</Text>
        <View style={styles.optionsRow}>
          {colors.map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorCircle,
                { backgroundColor: color },
                selectedColor === color && styles.colorCircleSelected,
                color === "#FFFFFF" && { borderWidth: 1, borderColor: "#DCDAD4" },
              ]}
              onPress={() => setSelectedColor(color)}
            >
              {selectedColor === color && (
                <View style={[styles.innerCheck, { backgroundColor: color === "#FFFFFF" ? "#0B1330" : "#FFFFFF" }]} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.divider} />

        {/* Size */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Size</Text>
          <TouchableOpacity><Text style={styles.sizeGuideLink}>Size guide</Text></TouchableOpacity>
        </View>
        <View style={styles.optionsRow}>
          {sizes.map((size) => {
            const isSelected = size === selectedSize;
            return (
              <TouchableOpacity
                key={size}
                style={[styles.selectorTab, isSelected && styles.selectorTabSelected]}
                onPress={() => setSelectedSize(size)}
              >
                <Text style={[styles.selectorText, isSelected && styles.selectorTextSelected]}>{size}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.divider} />

        {/* Design Position */}
        <Text style={styles.sectionTitle}>Design Position</Text>
        <View style={styles.optionsRow}>
          {positions.map((pos) => {
            const isSelected = pos === selectedPosition;
            return (
              <TouchableOpacity
                key={pos}
                style={[styles.selectorTab, isSelected && styles.selectorTabSelected, { flex: 1, maxWidth: 100 }]}
                onPress={() => setSelectedPosition(pos)}
              >
                <Text style={[styles.selectorText, isSelected && styles.selectorTextSelected]}>{pos}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.divider} />

        {/* Fabric */}
        <Text style={styles.sectionTitle}>Fabric Quality</Text>
        <View style={styles.optionsRow}>
          {fabrics.map((fab) => {
            const isSelected = fab === selectedFabric;
            return (
              <TouchableOpacity
                key={fab}
                style={[styles.selectorTab, isSelected && styles.selectorTabSelected, { paddingHorizontal: 16 }]}
                onPress={() => setSelectedFabric(fab)}
              >
                <Text style={[styles.selectorText, isSelected && styles.selectorTextSelected]}>{fab}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.divider} />

        {/* Quantity */}
        <View style={styles.quantityContainerRow}>
          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityCounterBox}>
            <TouchableOpacity onPress={decrementQty} style={styles.qtyBtn}>
              <Ionicons name="remove" size={18} color="#0B1330" />
            </TouchableOpacity>
            <Text style={styles.quantityValueText}>{quantity}</Text>
            <TouchableOpacity onPress={incrementQty} style={styles.qtyBtn}>
              <Ionicons name="add" size={18} color="#0B1330" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Upload */}
        <TouchableOpacity style={styles.uploadButton} onPress={handlePickDocument}>
          <MaterialCommunityIcons name="cloud-upload-outline" size={20} color="#0B1330" style={{ marginRight: 8 }} />
          <Text style={styles.uploadButtonText}>
            {uploadedFileName ? `Selected: ${uploadedFileName}` : "Upload Your Design"}
          </Text>
        </TouchableOpacity>

        {/* Designer link */}
        <View style={styles.designerPromptRow}>
          <Text style={styles.designerPromptText}>Need something specific? </Text>
          <TouchableOpacity style={styles.designerLinkFlex}>
            <Text style={styles.designerLinkText}>Talk to a designer</Text>
            <Ionicons name="arrow-forward" size={14} color="#B08D6B" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Bottom bar — onPress={handleAddToCart} yongeweho gusa */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: { flex: 1, backgroundColor: "#EBEAE6" },
  container: { flex: 1 },
  scrollContent: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 120 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 },
  iconPad: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#0B1330" },

  previewContainer: {
    height: 260,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderRadius: 16,
  },
  previewContainerActive: {
    backgroundColor: "#D4D2CD",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },

  tshirtAnimWrapper: {
    width: "72%",
    height: "88%",
    justifyContent: "center",
    alignItems: "center",
  },
  tshirtImage: { width: "100%", height: "100%" },

  sideLabelBadge: {
    position: "absolute",
    bottom: 28,
    left: 16,
    backgroundColor: "#0B1330",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  sideLabelText: { color: "#FFFFFF", fontSize: 11, fontWeight: "bold", letterSpacing: 1 },

  floatingTools: { position: "absolute", right: 5, top: 10, gap: 8, zIndex: 10 },
  toolCircle: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "#DCDAD4", justifyContent: "center", alignItems: "center",
  },
  toolCircleActive: { backgroundColor: "#0B1330" },
  tool3dText: { fontSize: 11, fontWeight: "bold", color: "#0B1330" },
  textActive: { color: "#FFFFFF" },

  dotsRow: { flexDirection: "row", gap: 6, bottom: 8, position: "absolute" },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#A8A6A1" },
  dotActive: { backgroundColor: "#0B1330", width: 14 },

  divider: { height: 1, backgroundColor: "#D9D8D3", marginVertical: 18 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", color: "#0B1330", marginBottom: 12 },
  sectionHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sizeGuideLink: { fontSize: 12, color: "#0B1330", textDecorationLine: "underline" },
  optionsRow: { flexDirection: "row", flexWrap: "wrap", gap: 10 },

  colorCircle: { width: 28, height: 28, borderRadius: 14, justifyContent: "center", alignItems: "center" },
  colorCircleSelected: { borderWidth: 2, borderColor: "#4F46E5" },
  innerCheck: { width: 8, height: 8, borderRadius: 4 },

  selectorTab: {
    backgroundColor: "#E2E1DD", minWidth: 44, height: 36,
    borderRadius: 10, justifyContent: "center", alignItems: "center", paddingHorizontal: 12,
  },
  selectorTabSelected: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#0B1330" },
  selectorText: { fontSize: 14, fontWeight: "500", color: "#4A4A4A" },
  selectorTextSelected: { color: "#0B1330", fontWeight: "bold" },

  quantityContainerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  quantityCounterBox: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#E2E1DD", borderRadius: 20, paddingHorizontal: 4, paddingVertical: 2,
  },
  qtyBtn: { padding: 8 },
  quantityValueText: { fontSize: 16, fontWeight: "bold", color: "#0B1330", paddingHorizontal: 14 },

  uploadButton: {
    borderWidth: 1, borderColor: "#A8A6A1", borderStyle: "dashed",
    backgroundColor: "#DCDAD4", borderRadius: 14, height: 48,
    flexDirection: "row", justifyContent: "center", alignItems: "center",
    marginTop: 25, marginBottom: 12, paddingHorizontal: 10,
  },
  uploadButtonText: { fontSize: 15, fontWeight: "600", color: "#0B1330" },

  designerPromptRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginBottom: 10 },
  designerPromptText: { fontSize: 13, color: "#555" },
  designerLinkFlex: { flexDirection: "row", alignItems: "center" },
  designerLinkText: { fontSize: 13, color: "#B08D6B", fontWeight: "600" },

  bottomBar: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    backgroundColor: "#EBEAE6", paddingHorizontal: 20, paddingBottom: 34, paddingTop: 10,
  },
  addToCartBtn: { backgroundColor: "#222D42", height: 48, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  addToCartText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
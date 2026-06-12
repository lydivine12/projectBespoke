import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as DocumentPicker from "expo-document-picker";

export default function CustomizeTshirtScreen() {
  // State for selections
  const [selectedColor, setSelectedColor] = useState("#FFFFFF");
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedPosition, setSelectedPosition] = useState("Front");
  const [selectedFabric, setSelectedFabric] = useState("Cotton");
  const [quantity, setQuantity] = useState(1);
  
  // Interactive Controls State
  const [rotation, setRotation] = useState(0); // Holds rotation angle degrees
  const [is3dMode, setIs3dMode] = useState(false); // Toggles 3D depth look
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // Configuration data
  const colors = [
    "#FFFFFF", "#000000", "#0B3CBA", "#7A828A", 
    "#B08D6B", "#FFCC00", "#1E293B", "#881B1B"
  ];
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const positions = ["Back", "Front", "Sleeves"];
  const fabrics = ["Polyester", "Cotton", "Polycotton"];

  // Quantity handlers
  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  // Rotate handler (Adds 90 degrees on each click)
  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  // Device Document Picker Handler
  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "image/*", // Limits selection to images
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

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconPad}>
            <Ionicons name="arrow-back" size={24} color="#0B1330" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Customize Hoodie</Text>
          <TouchableOpacity style={styles.iconPad}>
            <Ionicons name="bookmark-outline" size={24} color="#0B1330" />
          </TouchableOpacity>
        </View>

        {/* T-Shirt Preview Section */}
        <View style={[
          styles.previewContainer,
          is3dMode && styles.preview3DShadow // Inject active 3D styling block frame
        ]}>
          
          <Image
            source={require("../assets/images/jersey2.jpeg")} 
            style={[
              styles.tshirtImage, 
              { 
                tintColor: selectedColor,
                transform: [{ rotate: `${rotation}deg` }] // Reacts dynamically to rotation state
              }
            ]} 
            resizeMode="contain"
          />

          {/* Vertical Floating 3D Tools Controls */}
          <View style={styles.floatingTools}>
            {/* 3D Active State Button */}
            <TouchableOpacity 
              style={[styles.toolCircle, is3dMode && styles.toolCircleActive]} 
              onPress={() => setIs3dMode(!is3dMode)}
            >
              <Text style={[styles.tool3dText, is3dMode && styles.textActive]}>3D</Text>
            </TouchableOpacity>
            
            {/* Rotation Control Button */}
            <TouchableOpacity style={styles.toolCircle} onPress={handleRotate}>
              <Ionicons name="refresh" size={20} color="#0B1330" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.toolCircle}><Ionicons name="add-circle-outline" size={20} color="#0B1330" /></TouchableOpacity>
            <TouchableOpacity style={styles.toolCircle}><Ionicons name="remove-circle-outline" size={20} color="#0B1330" /></TouchableOpacity>
            <TouchableOpacity style={styles.toolCircle}><Ionicons name="arrow-redo-outline" size={20} color="#0B1330" /></TouchableOpacity>
          </View>

          {/* Carousel Dots Indicator */}
          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.divider} />

        {/* Color Picker Section */}
        <Text style={styles.sectionTitle}>Color</Text>
        <View style={styles.optionsRow}>
          {colors.map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorCircle,
                { backgroundColor: color },
                selectedColor === color && styles.colorCircleSelected,
                color === "#FFFFFF" && { borderWidth: 1, borderColor: "#DCDAD4" }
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

        {/* Size Selection Section */}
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

        {/* Design Position Section */}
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

        {/* Fabric Quality Section */}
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

        {/* Quantity Controls Row */}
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

        {/* Upload Design Button */}
        <TouchableOpacity style={styles.uploadButton} onPress={handlePickDocument}>
          <MaterialCommunityIcons name="cloud-upload-outline" size={20} color="#0B1330" style={{ marginRight: 8 }} />
          <Text style={styles.uploadButtonText}>
            {uploadedFileName ? `Selected: ${uploadedFileName}` : "Upload Your Design"}
          </Text>
        </TouchableOpacity>

        {/* Designer Prompt Link */}
        <View style={styles.designerPromptRow}>
          <Text style={styles.designerPromptText}>Need something specific? </Text>
          <TouchableOpacity style={styles.designerLinkFlex}>
            <Text style={styles.designerLinkText}>Talk to a designer</Text>
            <Ionicons name="arrow-forward" size={14} color="#B08D6B" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Sticky Bottom Action Bar Container */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartBtn}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#EBEAE6",
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 120, 
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  iconPad: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0B1330",
  },
  previewContainer: {
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    borderRadius: 16,
  },
  preview3DShadow: {
    backgroundColor: "#D4D2CD",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  tshirtImage: {
    width: "75%",
    height: "90%",
  },
  floatingTools: {
    position: "absolute",
    right: 5,
    top: 10,
    gap: 8,
    zIndex: 10,
  },
  toolCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#DCDAD4",
    justifyContent: "center",
    alignItems: "center",
  },
  toolCircleActive: {
    backgroundColor: "#0B1330",
  },
  tool3dText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#0B1330",
  },
  textActive: {
    color: "#FFFFFF",
  },
  dotsRow: {
    flexDirection: "row",
    gap: 6,
    bottom: 5,
    position: "absolute",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#A8A6A1",
  },
  dotActive: {
    backgroundColor: "#0B1330",
    width: 14,
  },
  divider: {
    height: 1,
    backgroundColor: "#D9D8D3",
    marginVertical: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 12,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sizeGuideLink: {
    fontSize: 12,
    color: "#0B1330",
    textDecorationLine: "underline",
  },
  optionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  colorCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  colorCircleSelected: {
    borderWidth: 2,
    borderColor: "#4F46E5", 
  },
  innerCheck: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  selectorTab: {
    backgroundColor: "#E2E1DD",
    minWidth: 44,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  selectorTabSelected: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#0B1330",
  },
  selectorText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#4A4A4A",
  },
  selectorTextSelected: {
    color: "#0B1330",
    fontWeight: "bold",
  },
  quantityContainerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantityCounterBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E2E1DD",
    borderRadius: 20,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  qtyBtn: {
    padding: 8,
  },
  quantityValueText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
    paddingHorizontal: 14,
  },
  uploadButton: {
    borderWidth: 1,
    borderColor: "#A8A6A1",
    borderStyle: "dashed",
    backgroundColor: "#DCDAD4",
    borderRadius: 14,
    height: 48,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  uploadButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0B1330",
  },
  designerPromptRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  designerPromptText: {
    fontSize: 13,
    color: "#555",
  },
  designerLinkFlex: {
    flexDirection: "row",
    alignItems: "center",
  },
  designerLinkText: {
    fontSize: 13,
    color: "#B08D6B",
    fontWeight: "600",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#EBEAE6",
    paddingHorizontal: 20,
    paddingBottom: 34, 
    paddingTop: 10,
  },
  addToCartBtn: {
    backgroundColor: "#222D42",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addToCartText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Animated,
  Alert,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// ─────────────────────────────────────────────────────────────────────────────
// COLORS — each color has its own cap image
// Replace the `image` require() paths with your actual per-color cap images.
// If you only have one cap image, just use the same file for all and apply
// a tint via the overlay approach shown below.
// ─────────────────────────────────────────────────────────────────────────────
const COLORS = [
  {
    id: 'beige',
    swatch: '#D4C4AA',
    // image: require('./assets/cap_beige.png'),  ← use when you have real images
    image: null, // null = use placeholder SVG below
    label: 'Beige',
  },
  {
    id: 'navy',
    swatch: '#1A1A2E',
    image: null,
    label: 'Navy',
  },
  {
    id: 'grey',
    swatch: '#9A9A9A',
    image: null,
    label: 'Grey',
  },
  {
    id: 'white',
    swatch: '#EAEAEA',
    image: null,
    label: 'White',
  },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

// ─────────────────────────────────────────────────────────────────────────────
// Cap SVG rendered via raw SVG XML colors
// ─────────────────────────────────────────────────────────────────────────────
function CapSVG({ crownColor, brimColor, billColor, size = 200 }) {
  // We render as a simple View-based illustration because react-native-svg
  // may not be installed. If you have react-native-svg, replace with real SVG.
  const ratio = size / 200;
  return (
    <View style={{ width: size, height: size * 0.85, alignItems: 'center', justifyContent: 'center' }}>
      {/* Shadow */}
      <View style={{
        position: 'absolute',
        bottom: 2,
        width: size * 0.82,
        height: size * 0.065,
        borderRadius: size * 0.04,
        backgroundColor: 'rgba(0,0,0,0.10)',
      }} />
      {/* Bill / Brim */}
      <View style={{
        position: 'absolute',
        bottom: size * 0.05,
        width: size * 0.85,
        height: size * 0.14,
        borderRadius: size * 0.07,
        backgroundColor: billColor,
      }} />
      {/* Crown */}
      <View style={{
        position: 'absolute',
        bottom: size * 0.10,
        width: size * 0.72,
        height: size * 0.60,
        borderTopLeftRadius: size * 0.36,
        borderTopRightRadius: size * 0.36,
        borderBottomLeftRadius: size * 0.06,
        borderBottomRightRadius: size * 0.06,
        backgroundColor: crownColor,
      }} />
      {/* Front panel seam */}
      <View style={{
        position: 'absolute',
        bottom: size * 0.14,
        width: size * 0.32,
        height: size * 0.50,
        borderTopLeftRadius: size * 0.16,
        borderTopRightRadius: size * 0.16,
        borderWidth: 0.8,
        borderColor: 'rgba(255,255,255,0.18)',
        backgroundColor: 'transparent',
      }} />
      {/* Button top */}
      <View style={{
        position: 'absolute',
        top: size * 0.04,
        width: size * 0.06,
        height: size * 0.06,
        borderRadius: size * 0.03,
        backgroundColor: brimColor,
      }} />
      {/* Sweatband highlight */}
      <View style={{
        position: 'absolute',
        bottom: size * 0.19,
        width: size * 0.70,
        height: size * 0.045,
        backgroundColor: brimColor,
        borderRadius: 2,
      }} />
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Derive crown/brim/bill from swatch hex
// ─────────────────────────────────────────────────────────────────────────────
function deriveCapColors(swatch: string) {
  // Parse hex → rgb → darken for brim/bill
  const hex = swatch.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const darken = (v: number, amt: number) =>
    Math.max(0, Math.round(v - v * amt)).toString(16).padStart(2, '0');
  const crown = swatch;
  const brim = `#${darken(r, 0.12)}${darken(g, 0.12)}${darken(b, 0.12)}`;
  const bill = `#${darken(r, 0.22)}${darken(g, 0.22)}${darken(b, 0.22)}`;
  return { crown, brim, bill };
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────────────────────────
export default function CustomizeCaps({ navigation }: any) {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedPos, setSelectedPos] = useState<'back' | 'front'>('back');
  const [quantity, setQuantity] = useState(1);
  const [uploadedDesign, setUploadedDesign] = useState<string | null>(null);
  const [is3D, setIs3D] = useState(false);
  const [zoom, setZoom] = useState(1);

  // Animated values
  const rotateY = useRef(new Animated.Value(0)).current;
  const spinZ = useRef(new Animated.Value(0)).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);
  const zoomAnim = useRef(new Animated.Value(1)).current;

  const capColors = deriveCapColors(selectedColor.swatch);

  // ── 3D toggle ────────────────────────────────────────────
  const toggle3D = () => {
    if (is3D) {
      loopRef.current?.stop();
      Animated.spring(rotateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 40,
        friction: 8,
      }).start();
      setIs3D(false);
    } else {
      setIs3D(true);
      loopRef.current = Animated.loop(
        Animated.sequence([
          Animated.timing(rotateY, { toValue: 1, duration: 700, useNativeDriver: true }),
          Animated.timing(rotateY, { toValue: -1, duration: 700, useNativeDriver: true }),
          Animated.timing(rotateY, { toValue: 0, duration: 700, useNativeDriver: true }),
        ])
      );
      loopRef.current.start();
    }
  };

  // ── Rotate once ──────────────────────────────────────────
  const handleRotate = () => {
    spinZ.setValue(0);
    Animated.timing(spinZ, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start(() => spinZ.setValue(0));
  };

  // ── Zoom ─────────────────────────────────────────────────
  const handleZoomIn = () => {
    const next = Math.min(zoom + 0.15, 2.0);
    setZoom(next);
    Animated.spring(zoomAnim, { toValue: next, useNativeDriver: true }).start();
  };
  const handleZoomOut = () => {
    const next = Math.max(zoom - 0.15, 0.6);
    setZoom(next);
    Animated.spring(zoomAnim, { toValue: next, useNativeDriver: true }).start();
  };

  // Interpolated transforms
  const tilt = rotateY.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-15deg', '0deg', '15deg'],
  });
  const spin = spinZ.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // ── Upload design ─────────────────────────────────────────
  const handleUpload = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Allow access to your photos.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setUploadedDesign(result.assets[0].uri);
    }
  };

  const addToCart = () => {
    Alert.alert(
      'Added to Cart!',
      `Color: ${selectedColor.label}\nSize: ${selectedSize}\nPosition: ${selectedPos.toUpperCase()}\nQty: ${quantity}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* ── Top Bar ─────────────────────────────────────── */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            if (navigation?.canGoBack()) {
              navigation.goBack();
            } else {
              Alert.alert('Navigate back', 'No previous screen in stack.');
            }
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.topTitle}>Customize Caps</Text>

        <TouchableOpacity
          style={[styles.badge3D, is3D && styles.badge3DOn]}
          onPress={toggle3D}
          activeOpacity={0.8}
        >
          <Text style={[styles.badge3DTxt, is3D && styles.badge3DTxtOn]}>3D</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Preview Area ─────────────────────────────── */}
        <View style={styles.previewArea}>
          {/* Right icon toolbar */}
          <View style={styles.iconBar}>
            {/* 3D */}
            <TouchableOpacity style={styles.iconCircle} onPress={toggle3D} activeOpacity={0.75}>
              <Text style={[styles.iconTxt, is3D && styles.iconTxtActive]}>3D</Text>
            </TouchableOpacity>
            {/* Rotate */}
            <TouchableOpacity style={styles.iconCircle} onPress={handleRotate} activeOpacity={0.75}>
              <Text style={styles.iconSym}>↻</Text>
            </TouchableOpacity>
            {/* Zoom in */}
            <TouchableOpacity style={styles.iconCircle} onPress={handleZoomIn} activeOpacity={0.75}>
              <Text style={styles.iconSym}>+</Text>
            </TouchableOpacity>
            {/* Zoom out */}
            <TouchableOpacity style={styles.iconCircle} onPress={handleZoomOut} activeOpacity={0.75}>
              <Text style={styles.iconSym}>−</Text>
            </TouchableOpacity>
          </View>

          {/* Cap with transforms */}
          <Animated.View
            style={[
              styles.capWrapper,
              {
                transform: [
                  { rotateY: tilt },
                  { rotate: spin },
                  { scale: zoomAnim },
                ],
              },
            ]}
          >
            {/* If color has a real image, show it; otherwise show built cap */}
            {selectedColor.image ? (
              <Image
                source={selectedColor.image}
                style={{ width: 200, height: 170 }}
                resizeMode="contain"
              />
            ) : (
              <CapSVG
                crownColor={capColors.crown}
                brimColor={capColors.brim}
                billColor={capColors.bill}
                size={200}
              />
            )}

            {/* Uploaded design overlay — position changes with front/back */}
            {uploadedDesign && (
              <View
                style={[
                  styles.designOverlay,
                  selectedPos === 'front'
                    ? { top: 52, left: '50%', marginLeft: -24 }
                    : { top: 65, left: '50%', marginLeft: -20 },
                ]}
              >
                <Image
                  source={{ uri: uploadedDesign }}
                  style={[
                    styles.designImg,
                    selectedPos === 'back' && { width: 40, height: 40, opacity: 0.75 },
                  ]}
                  resizeMode="contain"
                />
              </View>
            )}
          </Animated.View>

          {/* Dots */}
          <View style={styles.dotsRow}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={[styles.dot, i === 0 && styles.dotOn]} />
            ))}
          </View>
        </View>

        {/* ── Color ──────────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.label}>Color</Text>
          <View style={styles.colorRow}>
            {COLORS.map((c) => (
              <TouchableOpacity
                key={c.id}
                onPress={() => setSelectedColor(c)}
                style={[
                  styles.swatch,
                  { backgroundColor: c.swatch },
                  selectedColor.id === c.id && styles.swatchOn,
                  c.swatch === '#EAEAEA' && styles.swatchBorder,
                ]}
                activeOpacity={0.8}
              />
            ))}
          </View>
        </View>

        {/* ── Size ───────────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.label}>Size</Text>
          <View style={styles.sizeRow}>
            {SIZES.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSize(s)}
                style={[styles.sizeBtn, selectedSize === s && styles.sizeBtnOn]}
                activeOpacity={0.75}
              >
                <Text style={[styles.sizeTxt, selectedSize === s && styles.sizeTxtOn]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Design Position ─────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.label}>Design Position</Text>
          <View style={styles.posRow}>
            {(['back', 'front'] as const).map((p) => (
              <TouchableOpacity
                key={p}
                onPress={() => setSelectedPos(p)}
                style={[styles.posBtn, selectedPos === p && styles.posBtnOn]}
                activeOpacity={0.75}
              >
                <Text style={[styles.posTxt, selectedPos === p && styles.posTxtOn]}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Quantity ───────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              activeOpacity={0.75}
            >
              <Text style={styles.qtyBtnTxt}>−</Text>
            </TouchableOpacity>
            <View style={styles.qtyMid}>
              <Text style={styles.qtyTxt}>{quantity}</Text>
            </View>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => q + 1)}
              activeOpacity={0.75}
            >
              <Text style={styles.qtyBtnTxt}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Upload ─────────────────────────────────── */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload} activeOpacity={0.75}>
            <Text style={styles.uploadIcon}>⊙  </Text>
            <Text style={styles.uploadTxt}>Upload Your Design</Text>
          </TouchableOpacity>
          <Text style={styles.helpTxt}>
            Need something specific?{' '}
            <Text style={styles.helpLink}>Talk to a designer</Text>
          </Text>
        </View>

        <View style={{ height: 110 }} />
      </ScrollView>

      {/* ── Bottom Bar ─────────────────────────────────── */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addBtn} onPress={addToCart} activeOpacity={0.85}>
          <Text style={styles.addTxt}>Add to  Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },

  /* top bar */
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E4E4E4',
  },
  backBtn: { padding: 6, marginLeft: -4 },
  backArrow: { fontSize: 30, color: '#1a1a1a', lineHeight: 32 },
  topTitle: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  badge3D: {
    borderWidth: 1,
    borderColor: '#C8C8C8',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#fff',
  },
  badge3DOn: { backgroundColor: '#1a1a1a', borderColor: '#1a1a1a' },
  badge3DTxt: { fontSize: 11, fontWeight: '700', color: '#555', letterSpacing: 0.6 },
  badge3DTxtOn: { color: '#fff' },

  /* scroll */
  scroll: { paddingBottom: 16 },

  /* preview */
  previewArea: {
    backgroundColor: '#F7F5F2',
    minHeight: 270,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 20,
    paddingBottom: 10,
  },
  iconBar: {
    position: 'absolute',
    right: 12,
    top: 16,
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  iconTxt: { fontSize: 10, fontWeight: '700', color: '#555' },
  iconTxtActive: { color: '#1a6cff' },
  iconSym: { fontSize: 17, color: '#444', lineHeight: 19 },

  capWrapper: {
    width: 220,
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  designOverlay: { position: 'absolute' },
  designImg: { width: 48, height: 48 },

  dotsRow: { flexDirection: 'row', gap: 5, marginTop: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#CCC' },
  dotOn: { backgroundColor: '#1a1a1a' },

  /* sections */
  section: { paddingHorizontal: 18, marginTop: 20 },
  label: { fontSize: 13, color: '#888', marginBottom: 10 },

  /* colors */
  colorRow: { flexDirection: 'row', gap: 10 },
  swatch: {
    width: 30, height: 30, borderRadius: 15,
    borderWidth: 2, borderColor: 'transparent',
  },
  swatchOn: { borderColor: '#1a1a1a', transform: [{ scale: 1.18 }] },
  swatchBorder: { borderColor: '#CCCCCC', borderWidth: 1 },

  /* size */
  sizeRow: { flexDirection: 'row', gap: 7 },
  sizeBtn: {
    flex: 1, height: 38, borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth, borderColor: '#DDD',
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff',
  },
  sizeBtnOn: { borderColor: '#1a1a1a', borderWidth: 1.5 },
  sizeTxt: { fontSize: 13, color: '#666' },
  sizeTxtOn: { color: '#1a1a1a', fontWeight: '600' },

  /* position */
  posRow: { flexDirection: 'row', gap: 8 },
  posBtn: {
    flex: 1, height: 36, borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth, borderColor: '#DDD',
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff',
  },
  posBtnOn: { backgroundColor: '#F2F2F2', borderColor: '#BBBBBB' },
  posTxt: { fontSize: 13, color: '#AAAAAA' },
  posTxtOn: { color: '#1a1a1a', fontWeight: '500' },

  /* quantity */
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    width: 36, height: 36, borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth, borderColor: '#DDD',
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff',
  },
  qtyBtnTxt: { fontSize: 20, color: '#1a1a1a', lineHeight: 22 },
  qtyMid: {
    width: 48, height: 36,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#DDD',
    alignItems: 'center', justifyContent: 'center',
  },
  qtyTxt: { fontSize: 15, fontWeight: '500', color: '#1a1a1a' },

  /* upload */
  uploadBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    height: 48, borderWidth: 1.2, borderColor: '#CCC',
    borderStyle: 'dashed', borderRadius: 10,
    backgroundColor: '#FAFAFA', gap: 4,
  },
  uploadIcon: { fontSize: 17, color: '#777' },
  uploadTxt: { fontSize: 14, color: '#555' },
  helpTxt: { textAlign: 'center', marginTop: 9, fontSize: 12, color: '#AAAAAA' },
  helpLink: { color: '#1a6cff' },

  /* bottom */
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#fff',
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#EEE',
    paddingHorizontal: 18, paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 30 : 16,
  },
  addBtn: {
    backgroundColor: '#1a1a1a', height: 50,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  addTxt: { color: '#fff', fontSize: 16, fontWeight: '600', letterSpacing: 0.3 },
});
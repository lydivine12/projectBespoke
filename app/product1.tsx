import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL';

const ProductScreen: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);

  const sizes: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F0E8" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          {/* 
            Replace with your actual image:
            <Image source={require('./assets/hoodie.png')} style={styles.productImage} resizeMode="contain" />
          */}
          <View style={styles.imagePlaceholder}>
            <View style={styles.hoodieBack}>
              <Text style={styles.hoodieBackText}>Sunday{'\n'}Running{'\n'}Club</Text>
            </View>
            <View style={styles.hoodieFront} />
          </View>
        </View>

        {/* Product Details */}
        <View style={styles.detailsContainer}>
          {/* Title & Price */}
          <View style={styles.titleRow}>
            <Text style={styles.productName}>Hoodie</Text>
            <Text style={styles.price}>RWF 12,000</Text>
          </View>

          {/* Size Selector */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionLabel}>Size</Text>
            <View style={styles.sizeRow}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeButton,
                    selectedSize === size && styles.sizeButtonSelected,
                  ]}
                  onPress={() => setSelectedSize(size)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.sizeText,
                      selectedSize === size && styles.sizeTextSelected,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Choose Your Path */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionLabel}>Choose Your Path</Text>
          </View>

          {/* CTA Buttons */}
          <View style={styles.ctaContainer}>
            <TouchableOpacity style={styles.addToCartButton} activeOpacity={0.85}>
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.customizeButton} activeOpacity={0.85}>
              <Text style={styles.customizeText}>Start Customizing</Text>
              <Text style={styles.customizeArrow}> →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0E8',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 22,
    color: '#1A1A1A',
    fontWeight: '400',
  },

  // Image Section
  imageContainer: {
    width: width,
    height: width * 0.85,
    backgroundColor: '#EDE8DC',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  imagePlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  hoodieBack: {
    width: 130,
    height: 155,
    backgroundColor: '#E8E2D4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4CDB8',
  },
  hoodieBackText: {
    color: '#2D6A2D',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  hoodieFront: {
    width: 110,
    height: 140,
    backgroundColor: '#EAE4D6',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4CDB8',
  },

  // Details Section
  detailsContainer: {
    backgroundColor: '#F5F0E8',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  productName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },

  // Section blocks
  sectionBlock: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },

  // Size buttons
  sizeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  sizeButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#C8C2B0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  sizeButtonSelected: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  sizeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  sizeTextSelected: {
    color: '#F5F0E8',
  },

  // CTA Buttons
  ctaContainer: {
    marginTop: 8,
    gap: 12,
  },
  addToCartButton: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartText: {
    color: '#F5F0E8',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  customizeButton: {
    backgroundColor: '#C8B98A',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  customizeText: {
    color: '#1A1A1A',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  customizeArrow: {
    color: '#1A1A1A',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ProductScreen;
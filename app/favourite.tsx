import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";

export default function FavouriteScreen() {

  const favourites = [
    {
      name: "Sport Jersey",
      desc: "Light active wear",
      price: "RWF 16,000",
      image: require("../assets/images/jersey2.jpeg"),
    },

    {
      name: "Jumpsuit",
      desc: "One-piece stylish wear",
      price: "RWF 18,000",
      image: require("../assets/images/jersey1.jpeg"),
    },

    {
      name: "Bottles",
      desc: "Stay hydrated",
      price: "RWF 8,000",
      image: require("../assets/images/bottle.jpeg"),
    },

    {
      name: "Notebooks",
      desc: "Graphic marketing",
      price: "RWF 3,000",
      image: require("../assets/images/book.jpeg"),
    },

    {
      name: "Paper Bags",
      desc: "Classic",
      price: "RWF 2,000",
      image: require("../assets/images/bag.jpeg"),
    },
  ];

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >

        {/* Header */}
        <View style={styles.header}>

          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>

          <View>
            <Text style={styles.title}>
              Favorites
            </Text>

            <Text style={styles.subtitle}>
              Your saved items
            </Text>
          </View>

        </View>

        {/* Favourite Items */}
        {favourites.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
          >

            <Image
              source={item.image}
              style={styles.image}
            />

            <View style={styles.info}>

              <Text style={styles.productName}>
                {item.name}
              </Text>

              <Text style={styles.productDesc}>
                {item.desc}
              </Text>

              <Text style={styles.productPrice}>
                {item.price}
              </Text>

            </View>

            <View style={styles.rightSide}>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#444"
              />

              <Ionicons
                name="heart"
                size={24}
                color="#444"
                style={{
                  marginTop: 25,
                }}
              />

            </View>

          </TouchableOpacity>
        ))}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#b7b8ba",
    paddingTop: 55,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#2C3345",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  title: {
    color: "#0c0101",
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#2f2a2a",
    marginTop: 3,
  },

  card: {
    backgroundColor: "#F4F3EF",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },

  productDesc: {
    color: "#666",
    marginTop: 3,
    fontSize: 13,
  },

  productPrice: {
    color: "#666",
    marginTop: 6,
    fontSize: 12,
  },

  rightSide: {
    alignItems: "center",
    justifyContent: "space-between",
    height: 70,
  },
});
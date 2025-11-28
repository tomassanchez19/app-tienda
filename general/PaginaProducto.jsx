
   
import {React, useEffect, useState} from "react";
import { View, Text, ImageBackground,Image, Pressable, StyleSheet, ScrollView,ActivityIndicator } from "react-native";
import Svg, { Path } from "react-native-svg";

import { ElementoTienda } from "./api/api";

export default function ProductoScreen({navigation, route}) {
    const {id} = route.params
    const [data, setData] = useState([])
    useEffect(()=>{
        async function fetchdata() {
            const datos = await ElementoTienda({id})
            setData([datos])
        }
        fetchdata()
    },[])
  return (
    <ScrollView  contentContainerStyle={{flexGrow: 1, justifyContent: "center", alignItems: "center" }}>
        {data.length > 0 ? (
            data.map((item)=>(
                <View style={styles.container}>
                

                    <View style={styles.header}>
                        <Pressable onPress={()=>{navigation.goBack()}}>
                            <View style={styles.icon}>
                                <Svg width="24" height="24" fill="#141118" viewBox="0 0 256 256">
                                    <Path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/>
                                </Svg>
                            </View>
                        </Pressable>
                    </View>

                    
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain"/>
                    </View>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.category}>{item.category}</Text>
                        
                    <Text style={styles.description} numberOfLines={2}>
                        {item.description}
                    </Text>

                    
                    <View style={styles.footer}>
                        
                        <Pressable style={styles.addToCart}>
                        <Text style={styles.addCartText}>Agregar al carrito</Text>
                        </Pressable>
                    </View>

                </View>
        ))
        ):(
            <View style={styles.containerCargando}><ActivityIndicator size="large" color="#7f13ec" /></View>
        )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
   containerCargando:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
    
  },
  container: { 
    flex: 1, 
    
    backgroundColor: "#fff", 
    justifyContent: "space-between" 
  },
  header: { flexDirection: "row", justifyContent: "space-between", padding: 16, paddingBottom: 4 },
  icon: { width: 48, height: 48, justifyContent: "center", alignItems: "center" },
    imageContainer: {
    width: "100%",
    height: 350,
    overflow: "hidden",
    borderRadius: 12,
    },

    image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    },

  title: { fontSize: 22, fontWeight: "bold", color: "#141118", paddingHorizontal: 16, paddingTop: 20 },
  category: { fontSize: 14, color: "#756189", paddingHorizontal: 16, marginTop: 4 },
  description: { fontSize: 16, color: "#141118", padding: 16, paddingTop: 8 },
  footer: { paddingBottom: 10 },
  addToCart: {
    backgroundColor: "#8013ec",
    marginHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  addCartText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  navbar: {
    borderTopWidth: 1,
    borderTopColor: "#f2f0f4",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    marginTop: 10,
  },
  navItem: { alignItems: "center" },
  navLabel: { color: "#756189", fontSize: 12 },
  navLabelActive: { color: "#141118", fontWeight: "bold", fontSize: 12 },
});

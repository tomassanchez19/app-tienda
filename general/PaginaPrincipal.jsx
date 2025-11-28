import { useEffect, useState } from "react"
import { View, Text, Pressable, StyleSheet, Image, ScrollView } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { ElementosTienda } from "./api/api"
import { TextInput } from "react-native-web"
import { ActivityIndicator } from "react-native"

export default function PaginaPrincipal({ navigation }) {
  const [data, setData] = useState([])
  const [text,setText] = useState("")
  useEffect(() => {
    async function fetchdata() {
      const datos = await ElementosTienda();
      setData(datos)
    }
    fetchdata()
  }, [])

  return (
    <ScrollView>
        <View style={styles.header}>
            <Text style={styles.titulo}>Tienda Leo</Text>
        </View>
      <ScrollView style={styles.container}>
        
        <View>
            <TextInput style={styles.serchbar}  placeholder="Buscar" placeholderTextColor="#555" value={text} onChangeText={setText}/>
        </View>
        <View><Text>{text}</Text></View>
        <Text style={styles.tituloSec}>Productos</Text>
        <View style={styles.grid}>
          {data.length > 0 ? (
            data.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />

                <Text style={styles.productTitle}  numberOfLines={1}>{item.title} </Text>
                <Text style={styles.price}>${item.price}</Text>
                <Pressable
                  style={styles.button}
                  onPress={() => navigation.navigate("Producto", { id: item.id })}
                >
                  <Text style={styles.buttonText}>Ver más</Text>
                </Pressable>
              </View>
            ))
          ) : (
            <View style={styles.containerCargando}><ActivityIndicator size="large" color="#7f13ec" /></View>
          )}
        </View>

      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:"#fff",
    padding:10,

  },
  header:{
    padding:"none",
    margin:"none",
    color:"#fff",
    fontSize:30,
    fontWeight:"bolder",
    backgroundColor:"#7f13ec",
  },
  containerCargando:{
    flexGrow:1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  tituloSec:{
    height:25,
    width:"25%",
    backgroundColor:"#b776f85d",
    borderRadius:10,
    color:"#7f13ec",
    textAlign:"center",
    alignItems:"center",
    marginBottom:10,
    fontWeight:400,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  infoUser:{
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    height:25,
    width:25,
    borderRadius:20,
    backgroundColor:"#7f13ec",
    color:"#fff"
  },
  titulo: {
    fontSize: 20,
    fontWeight: 500,
    marginBottom: 15,
    display:"flex",
    justifyContent:"center",
    gap:130,
    fontSize:30,
    fontWeight:"bolder",
    color:"#fff"
  },


  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#f1f1f16e",
    fontWeight:200,
    fontSize:6,
    borderRadius:12,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 80,
    resizeMode: "contain",
    marginBottom: 10,
  },
  serchbar:{
    backgroundColor: "#d6d6d693",
    textDecorationLine:"none",
    borderRadius:10,
    width:"100%",
    height:40,
    marginBottom:10,
    marginTop:10,
    padding:12,
 },
  productTitle: {
    fontSize: 14,
    fontWeight: 400,
    marginBottom: 5,
    color:"#000"
  },

  price: {
    fontSize: 12,
    color: "#000",
    fontWeight: 500,
    marginBottom: 6,
  },

  description: {
    fontSize: 15,
    color: "#fff",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#7f13ec",
    padding: 8,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

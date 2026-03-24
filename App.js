import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function App() {
  const[material, setMaterial] = useState('');
  const[quantidade, setQuantidade] = useState('');

function confirmRece() {
  Alert.alert(
    "Dados",
    `Material: ${material}\nQuantidade: ${quantidade}`
  );
}
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registro de entrada de almoxarifado</Text>
      <Text>Material</Text>
      <TextInput
        style={styles.txtInput}
        placeholder="Indique o material"
        value={material}
        onChangeText={setMaterial}
      />
      <Text>Quantidade</Text>
        <TextInput
        style={styles.txtInput}
        placeholder="Indique a quantidade"
        value={quantidade}
        onChangeText={setQuantidade}
      />
      <TouchableOpacity
      style={styles.botao}
      onPress={confirmRece}
      activeOpacity={0.7}
      >
        <Text style={styles.txtBnt}>Confirmar recebimento</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao: {
    backgroundColor: '#005DA5',
    padding: 15, 
    borderRadius: 15
  },
  txtBnt: {
    color: '#FFF', 
    textAlign: 'center'
  },
  titulo: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 10,
  },
  txtInput: {
    width: '80%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 15,
  }
});

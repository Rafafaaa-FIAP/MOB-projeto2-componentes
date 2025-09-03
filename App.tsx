import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const onPress = () => alert('Olá');

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Qual seu nome, amigo?</Text>
      <TextInput style={styles.textInput}></TextInput>
      <TouchableOpacity onPress={onPress} style={styles.button}>
        <Text style={styles.textButton}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  textInput: {
    width: '90%',
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 4,
    fontSize: 16,
  },
  button: {
    width: '98%',
    backgroundColor: 'purple',
    padding: 8,
    borderRadius: 4,
  },
  textButton: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  }
});

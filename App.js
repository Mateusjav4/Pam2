// IMPORTAÇÃO
import {useState} from 'react';
import {Text,View,TextInput,TouchableOpacity} from 'react-native';
import styles from './styles';

export default function Aplicacao(){

  const [n1,setN1] = useState()
  const [n2,setN2] = useState()
  const [soma,setSoma] = useState()
  const [subtracao,setSubtracao] = useState()
  const [multiplicacao,setMultiplicacao] = useState()
  const [divisao,setDivisao] = useState()

  const calcularOperacoes = ()=>{
    const v1 = parseFloat(n1)
    const v2 = parseFloat(n2)

    if (isNaN(v1) || isNaN(v2)) {
      setSoma('---')
      setSubtracao('---')
      setMultiplicacao('---')
      setDivisao('---')
      return
    }

    setSoma(v1 + v2)
    setSubtracao(v1 - v2)
    setMultiplicacao(v1 * v2)
    setDivisao(v2 !== 0 ? (v1 / v2) : 'Divisão por 0')
  }
    
  return(
    <View style={styles.tudo}>

      <View>
        <Text style={styles.titulo}> Somando dois Valores </Text>
      </View>

      <View style={styles.bloco}>
        <Text> Primeiro número: </Text>          
        <TextInput              
          style={styles.caixaDeTexto}
          placeholder='Digite aqui o primeiro número'
          placeholderTextColor='#6f6f6f'
          autoFocus={true}
          keyboardType={'numeric'}

          onChangeText = {text =>setN1(text)}
        />            
      </View>           

      <View style={styles.bloco}>
        <Text> Segundo número:  </Text>          
        <TextInput
          style={styles.caixaDeTexto}
          placeholder='Digite aqui o segundo número'
          placeholderTextColor='#6f6f6f'              
          keyboardType={'numeric'}
          // evento para mudar o estado da caixa de texto
          onChangeText = {text =>setN2(text)}
        />            
      </View>           

      <View style={styles.bloco}>           

        <TouchableOpacity 
          style={styles.botao} 
          onPress={calcularOperacoes}
          activeOpacity={0.5}
        >
          <Text style={styles.textoBotao}> Calcular operações </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bloco}>
          <Text style={styles.resposta}>Soma: {soma}</Text>
          <Text style={styles.resposta}>Subtração: {subtracao}</Text>
          <Text style={styles.resposta}>Multiplicação: {multiplicacao}</Text>
          <Text style={styles.resposta}>Divisão: {divisao}</Text>
      </View>
      
    </View>
);
}
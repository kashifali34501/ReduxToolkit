import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Third from './Third'
import { useDispatch } from 'react-redux'
import { decrement } from './slices/CounterSlices'

const Second = () => {
  const dispatch = useDispatch();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Second</Text>
      <Button title='Decrement' onPress={() => dispatch(decrement())}/>
      <Third/>
    </View>
  )
}

export default Second

const styles = StyleSheet.create({
container:{
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    padding:16,
  },
  text:{
    fontSize:20,
    fontWeight:'500',
    marginBottom:16,
  }
})
import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Second from './Second';
import { useDispatch } from 'react-redux';
import { increment } from './slices/CounterSlices';

const First = () => {
  const dispatch = useDispatch();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>First</Text>
      <Button title='Go to Second' onPress={()=> dispatch(increment())}/>
        <Second/>
    </View>
  )
}

export default First

const styles = StyleSheet.create({
  container:{
    flex:1,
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
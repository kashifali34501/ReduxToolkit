import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';

const Third = () => {
  const count = useSelector(
    (state: any) => state.counter?.value??0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Third</Text>
      <Text style={styles.countText}>Count: {count}</Text>
    </View>
  );
};

export default Third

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
  },
  countText:{
    fontSize:18,
    fontWeight:'400',
    color:'#333',
    marginTop:8,
  }
})
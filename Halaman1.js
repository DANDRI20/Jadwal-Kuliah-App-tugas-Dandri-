import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { mataKuliah } from './data';

const Halaman1 = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Ringkasan Mata Kuliah</Text>
      {mataKuliah.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.nama}>{item.nama}</Text>
          <Text>Kode: {item.kode} | SKS: {item.sks}</Text>
          <Text>Dosen: {item.dosen}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  nama: { fontSize: 16, fontWeight: 'bold' }
});

export default Halaman1;
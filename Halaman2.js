import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { daftarPertemuan } from './data';

const Halaman2 = () => {
  return (
    <FlatList
      data={daftarPertemuan}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={() => <Text style={styles.header}>Daftar Pertemuan</Text>}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.matkul}>{item.matkul} — Pertemuan {item.ke}</Text>
          <Text>{item.topik} · {item.tanggal}</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  header: { fontSize: 22, fontWeight: 'bold', padding: 20 },
  item: { padding: 20, backgroundColor: '#fff' },
  matkul: { fontSize: 16, fontWeight: 'bold' },
  separator: { height: 1, backgroundColor: '#ccc' }
});

export default Halaman2;
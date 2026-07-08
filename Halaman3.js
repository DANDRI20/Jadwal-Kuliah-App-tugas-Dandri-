import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { jadwalMingguan } from './data';

const Halaman3 = () => {
  return (
    <SectionList
      sections={jadwalMingguan}
      keyExtractor={(item) => item.id}
      renderSectionHeader={({ section: { title } }) => (
        <Text style={styles.header}>{title}</Text>
      )}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.matkul}>{item.matkul}</Text>
          <Text>{item.ruang} | {item.jam}</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  header: { fontSize: 18, fontWeight: 'bold', backgroundColor: '#e0e0e0', padding: 10 },
  item: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  matkul: { fontSize: 16, fontWeight: 'bold' }
});

export default Halaman3;
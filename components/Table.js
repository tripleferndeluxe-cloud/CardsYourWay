import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function Table({ children }) {
  return (
    <View style={styles.table}>
      <View style={styles.felt}>
        {/* Table border / railing */}
        <View style={styles.railing}>
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  table: {
    flex: 1,
    backgroundColor: '#1a472a',
  },
  felt: {
    flex: 1,
    backgroundColor: '#1a472a',
    margin: 10,
    borderRadius: 20,
    overflow: 'hidden',
  },
  railing: {
    flex: 1,
    borderWidth: 8,
    borderColor: '#5c3a1e',
    borderRadius: 20,
    backgroundColor: '#1a472a',
  },
});

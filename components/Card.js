import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Card({ card, onPress, isHandCard, style }) {
  const isRed = card.suit === '♥' || card.suit === '♦';
  
  if (!card.faceUp) {
    return (
      <TouchableOpacity 
        style={[styles.card, styles.cardBack, style]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={styles.cardBackPattern}>
          <Text style={styles.cardBackText}>CYW</Text>
        </View>
      </TouchableOpacity>
    );
  }
  
  return (
    <TouchableOpacity 
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.topLeft}>
          <Text style={[styles.value, isRed && styles.redText]}>
            {card.value}
          </Text>
          <Text style={[styles.suitSmall, isRed && styles.redText]}>
            {card.suit}
          </Text>
        </View>
        
        <Text style={[styles.suitLarge, isRed && styles.redText]}>
          {card.suit}
        </Text>
        
        <View style={styles.bottomRight}>
          <Text style={[styles.value, isRed && styles.redText, styles.upsideDown]}>
            {card.value}
          </Text>
          <Text style={[styles.suitSmall, isRed && styles.redText, styles.upsideDown]}>
            {card.suit}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 60,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  cardBack: {
    backgroundColor: '#1a3a5c',
    borderWidth: 2,
    borderColor: '#0d2137',
  },
  cardBackPattern: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a3a5c',
    margin: 3,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#4a7a9c',
  },
  cardBackText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#c41e3a',
  },
  cardContent: {
    flex: 1,
    padding: 3,
  },
  topLeft: {
    alignItems: 'flex-start',
  },
  bottomRight: {
    position: 'absolute',
    bottom: 3,
    right: 3,
    alignItems: 'flex-end',
  },
  value: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  suitSmall: {
    fontSize: 10,
    color: '#000',
  },
  suitLarge: {
    fontSize: 28,
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -14,
    marginTop: -14,
    color: '#000',
  },
  redText: {
    color: '#c41e3a',
  },
  upsideDown: {
    transform: [{ rotate: '180deg' }],
  },
});

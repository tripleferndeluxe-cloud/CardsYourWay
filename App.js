import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Card from './components/Card';
import DraggableCard from './components/DraggableCard';
import Table from './components/Table';

// Generate a standard 52-card deck
const SUITS = ['♠', '♥', '♦', '♣'];
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function createDeck() {
  const deck = [];
  let id = 0;
  for (const suit of SUITS) {
    for (const value of VALUES) {
      deck.push({
        id: id++,
        suit,
        value,
        faceUp: false,
      });
    }
  }
  return shuffleDeck(deck);
}

function shuffleDeck(deck) {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function App() {
  const [deck, setDeck] = useState(createDeck);
  const [handCards, setHandCards] = useState([]);
  const [tableCards, setTableCards] = useState([]);
  const [showMenu, setShowMenu] = useState(true);

  // Deal initial hand
  const dealInitialHand = (count) => {
    const toDeal = deck.slice(0, count);
    const remaining = deck.slice(count);
    
    setHandCards(toDeal.map(card => ({ ...card, faceUp: true })));
    setDeck(remaining);
  };

  // Draw single card from deck
  const drawCard = () => {
    if (deck.length === 0) return;
    
    const drawnCard = deck[0];
    const remaining = deck.slice(1);
    
    setHandCards([...handCards, { ...drawnCard, faceUp: true }]);
    setDeck(remaining);
  };

  // Play card from hand to table (dragged and dropped)
  const playCardToTable = (card, dropX, dropY) => {
    setHandCards(handCards.filter(c => c.id !== card.id));
    setTableCards([...tableCards, { 
      ...card, 
      faceUp: true, 
      x: dropX - 30, // Center card on drop point
      y: dropY - 40, 
    }]);
  };

  // Play card from hand to table (tapped - goes to center)
  const playCardByTap = (card) => {
    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
    setHandCards(handCards.filter(c => c.id !== card.id));
    setTableCards([...tableCards, { 
      ...card, 
      faceUp: true, 
      x: screenWidth / 2 - 30 + Math.random() * 60 - 30,
      y: screenHeight / 2 - 80 + Math.random() * 40 - 20,
    }]);
  };

  const flipCard = (card) => {
    setTableCards(tableCards.map(c => 
      c.id === card.id ? { ...c, faceUp: !c.faceUp } : c
    ));
  };

  const newGame = () => {
    setDeck(createDeck());
    setHandCards([]);
    setTableCards([]);
    setShowMenu(false);
  };

  // Calculate hand layout (Madeline-style overlap)
  const getHandLayout = () => {
    const { width: screenWidth } = Dimensions.get('window');
    const CARD_W = 60;
    const maxHandWidth = screenWidth - 40;
    const minGap = 15;
    const handCount = handCards.length;
    
    if (handCount === 0) return [];
    
    let gap = handCount > 1 ? (maxHandWidth - CARD_W) / (handCount - 1) : 0;
    if (gap > CARD_W + 8) gap = CARD_W + 8;
    if (gap < minGap) gap = minGap;
    
    const totalW = (handCount - 1) * gap + CARD_W;
    const startX = (screenWidth - totalW) / 2;
    
    return handCards.map((card, index) => ({
      ...card,
      x: startX + index * gap,
      zIndex: index,
    }));
  };

  if (showMenu) {
    return (
      <View style={styles.menuContainer}>
        <Text style={styles.title}>Cards Your Way</Text>
        <Text style={styles.subtitle}>Your portable card table</Text>
        
        <TouchableOpacity style={styles.menuButton} onPress={() => { newGame(); dealInitialHand(7); }}>
          <Text style={styles.menuButtonText}>Deal 7 Cards</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.menuButton, styles.secondaryButton]}
          onPress={newGame}
        >
          <Text style={styles.menuButtonText}>Empty Table</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handLayout = getHandLayout();

  return (
    <GestureHandlerRootView style={styles.container}>
      <Table>
        {/* Table cards - tappable to flip */}
        {tableCards.map(card => (
          <Card
            key={card.id}
            card={card}
            onPress={() => flipCard(card)}
            style={{
              position: 'absolute',
              left: card.x,
              top: card.y,
            }}
          />
        ))}
        
        {/* Deck - tap to draw one card */}
        {deck.length > 0 && (
          <TouchableOpacity 
            style={styles.deckPile}
            onPress={drawCard}
          >
            <Text style={styles.deckText}>Draw</Text>
            <Text style={styles.deckCount}>{deck.length}</Text>
          </TouchableOpacity>
        )}
      </Table>
      
      {/* Player's hand - draggable cards */}
      <View style={styles.handContainer}>
        {[...handLayout].reverse().map((card, reversedIndex) => {
          const originalIndex = handLayout.length - 1 - reversedIndex;
          return (
            <DraggableCard
              key={card.id}
              card={card}
              onPlayToTable={playCardToTable}
              style={{
                position: 'absolute',
                left: card.x,
                bottom: 10,
                zIndex: originalIndex,
              }}
            />
          );
        })}
      </View>
      
      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={() => dealInitialHand(5)}
        >
          <Text style={styles.controlText}>Deal 5</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={() => {
            const allCards = [...handCards, ...tableCards, ...deck];
            const reshuffled = shuffleDeck(allCards);
            setDeck(reshuffled.slice(5));
            setHandCards(reshuffled.slice(0, 5).map(c => ({ ...c, faceUp: true })));
            setTableCards([]);
          }}
        >
          <Text style={styles.controlText}>Reshuffle All</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.controlButton, styles.resetButton]}
          onPress={() => setShowMenu(true)}
        >
          <Text style={styles.controlText}>Menu</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a472a',
  },
  menuContainer: {
    flex: 1,
    backgroundColor: '#1a472a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 18,
    color: '#8fbc8f',
    marginBottom: 40,
  },
  menuButton: {
    backgroundColor: '#c41e3a',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  secondaryButton: {
    backgroundColor: '#2d5a3d',
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  handContainer: {
    position: 'absolute',
    bottom: 70,
    left: 0,
    right: 0,
    height: 110,
  },
  deckPile: {
    position: 'absolute',
    right: 20,
    top: 20,
    width: 60,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#333',
  },
  deckText: {
    fontSize: 10,
    color: '#333',
  },
  deckCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  controlButton: {
    backgroundColor: '#2d5a3d',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  controlText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#c41e3a',
  },
});

import React, { useRef } from 'react';
import { StyleSheet, Animated, PanResponder, Dimensions } from 'react-native';
import Card from './Card';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const TABLE_THRESHOLD = SCREEN_HEIGHT * 0.65;

export default function DraggableCard({ card, onPlayToTable, style }) {
  const pan = useRef(new Animated.ValueXY()).current;
  const scale = useRef(new Animated.Value(1)).current;
  const isDragging = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      
      onPanResponderGrant: () => {
        isDragging.current = true;
        Animated.spring(scale, {
          toValue: 1.1,
          useNativeDriver: false,
        }).start();
      },
      
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),
      
      onPanResponderRelease: (e, gestureState) => {
        isDragging.current = false;
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: false,
        }).start();
        
        const absoluteY = e.nativeEvent.pageY;
        const absoluteX = e.nativeEvent.pageX;
        
        if (absoluteY < TABLE_THRESHOLD) {
          onPlayToTable(card, absoluteX, absoluteY);
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  return (
    <Animated.View
      style={[
        style,
        {
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
            { scale: scale },
          ],
          zIndex: isDragging.current ? 1000 : style.zIndex || 1,
        },
      ]}
      {...panResponder.panHandlers}
    >
      <Card card={card} isHandCard={true} />
    </Animated.View>
  );
}

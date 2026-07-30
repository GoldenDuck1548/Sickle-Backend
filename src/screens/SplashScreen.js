import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withDelay, 
  withTiming,
  Easing
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// 📐 DESIGNER HELIX LOGO SHAPE (Interlocking abstract medical "S")
const S_ICON_GRID = [
  { x: 35, y: -75 }, { x: 20, y: -80 }, { x: 2, y: -82 }, { x: -16, y: -78 }, { x: -32, y: -68 }, { x: -42, y: -52 }, { x: -44, y: -34 },
  { x: -38, y: -18 }, { x: -26, y: -4 }, { x: -12, y: 8 }, { x: 2, y: 18 }, { x: 16, y: 30 }, { x: 28, y: 44 }, { x: 36, y: 60 },
  { x: -35, y: 75 }, { x: -20, y: 80 }, { x: -2, y: 82 }, { x: 16, y: 78 }, { x: 32, y: 68 }, { x: 42, y: 52 }, { x: 44, y: 34 },
  { x: 38, y: 18 }, { x: 26, y: 4 }, { x: 12, y: -8 }, { x: -2, y: -18 }, { x: -16, y: -30 }, { x: -28, y: -44 }, { x: -36, y: -60 },
  { x: -6, y: -2 }, { x: 0, y: 0 }, { x: 6, y: 2 }, { x: -14, y: -10 }, { x: 14, y: 10 }
];

// Approximate alignment paths for the background cells to rush toward
const TEXT_APPROX_PATH = [
  { x: -80, y: 125 }, { x: -65, y: 125 }, { x: -50, y: 125 }, { x: -35, y: 125 }, 
  { x: -20, y: 125 }, { x: -5, y: 125 },  { x: 10, y: 125 },  { x: 25, y: 125 }, 
  { x: 40, y: 125 },  { x: 55, y: 125 },  { x: 70, y: 125 },  { x: 85, y: 125 }
];

const createCellData = () => {
  const cells = [];
  let idCounter = 0;

  // Combine paths so particles are distributed everywhere
  const masterGrid = [...S_ICON_GRID, ...TEXT_APPROX_PATH, ...TEXT_APPROX_PATH];

  masterGrid.forEach((target, index) => {
    const angle = Math.random() * Math.PI * 2;
    const spawnDistance = SCREEN_WIDTH * (1.4 + Math.random() * 0.4); 
    const isTextTrack = index >= S_ICON_GRID.length;

    cells.push({
      id: idCounter++,
      startX: Math.cos(angle) * spawnDistance,
      startY: Math.sin(angle) * spawnDistance,
      targetX: target.x,
      targetY: target.y,
      isTextTrack: isTextTrack,
      // 1️⃣ CIRCULAR SIZING: Keeps all particles perfectly round and uniform
      size: isTextTrack ? 10 + Math.random() * 4 : 14 + Math.random() * 4, 
      spinSpeed: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 240),
      delay: Math.random() * 400, 
    });
  });

  return cells;
};

export default function SplashScreen({ navigation }) {
  const cellData = React.useMemo(() => createCellData(), []);
  
  const assemblyProgress = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTracking = useSharedValue(24);

  useEffect(() => {
    // Smooth cinematic spring entry
    assemblyProgress.value = withSpring(1, {
      damping: 15,      
      stiffness: 45,    
      mass: 1.1,
    });

    // 2️⃣ MASK FADE REVEAL: Smoothly fades in crisp white typography right as cells meet
    textOpacity.value = withDelay(1600, withTiming(1, { duration: 600 }));
    textTracking.value = withDelay(1600, withTiming(6, { duration: 900, easing: Easing.out(Easing.quad) }));

    const timer = setTimeout(() => {
      navigation.replace('Language');
    }, 4900);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      
      {/* 🩸 Perfect Circular Cellular Flow Layer */}
      {cellData.map((cell) => {
        const animatedCell = useAnimatedStyle(() => {
          const currentX = cell.startX + (cell.targetX - cell.startX) * assemblyProgress.value;
          const currentY = cell.startY + (cell.targetY - cell.startY) * assemblyProgress.value;
          const currentRotation = cell.spinSpeed * (1 - assemblyProgress.value);
          const scale = 0.2 + (1 - 0.2) * assemblyProgress.value;

          // Background text track cells fade away gracefully as the clean text appears
          const opacity = cell.isTextTrack && assemblyProgress.value > 0.88
            ? withTiming(0, { duration: 300 })
            : 0.9;

          return {
            transform: [
              { translateX: currentX },
              { translateY: currentY },
              { rotate: `${currentRotation}deg` },
              { scale: scale }
            ],
            opacity: opacity,
          };
        });

        return (
          <Animated.View
            key={cell.id}
            style={[
              styles.circularCellParticle,
              { 
                width: cell.size, 
                height: cell.size, 
                borderRadius: cell.size / 2 // 1️⃣ FORCE PERFECT CIRCLE
              },
              useAnimatedStyle(() => ({
                opacity: withDelay(cell.delay, withTiming(animatedCell.opacity, { duration: 150 }))
              })),
              animatedCell,
            ]}
          />
        );
      })}

      {/* 📝 RAZOR-SHARP TEXT LAYER OVERLAY */}
      <Animated.View style={[
        styles.textContainer,
        useAnimatedStyle(() => ({
          opacity: textOpacity.value,
        }))
      ]}>
        <Animated.Text style={[
          styles.title,
          useAnimatedStyle(() => ({ letterSpacing: textTracking.value }))
        ]}>
          SICKLE
        </Animated.Text>
      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 1️⃣ ROUND CELL DEFINITION: Perfect circles with clean light glowing accents
  circularCellParticle: {
    position: 'absolute',
    backgroundColor: '#B22222', 
    borderWidth: 0.6,
    borderColor: '#ff6666',
    shadowColor: '#B22222',  
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  textContainer: {
    position: 'absolute',
    top: '50%',
    marginTop: 110, // Places it perfectly matching your layout coordinates
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

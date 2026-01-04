import { LinearGradient } from 'expo-linear-gradient';
import { useRef, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StopwatchApp() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  const startStopwatch = () => {
    if (!running) {
      const startTime = Date.now() - time;
      timerRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
      setRunning(true);
    } else {
      clearInterval(timerRef.current);
      setRunning(false);
    }
  };

  const resetStopwatch = () => {
    clearInterval(timerRef.current);
    setTime(0);
    setRunning(false);
  };

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return (
      (minutes < 10 ? '0' : '') + minutes + ':' +
      (seconds < 10 ? '0' : '') + seconds + ':' +
      (milliseconds < 10 ? '0' : '') + milliseconds
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.background}>
        <SafeAreaView style={styles.content}>
          <Text style={styles.title}>KRONOMETRE</Text>
          
          <View style={styles.timerCircle}>
            <Text style={styles.timerText}>{formatTime()}</Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, running ? styles.stopBtn : styles.startBtn]} 
              onPress={startStopwatch}
            >
              <Text style={styles.buttonText}>{running ? 'DURDUR' : 'BAŞLAT'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={resetStopwatch}>
              <Text style={styles.buttonText}>SIFIRLA</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#a855f7', fontSize: 24, fontWeight: 'bold', letterSpacing: 5, marginBottom: 50 },
  timerCircle: { 
    width: 280, height: 280, borderRadius: 140, 
    borderWidth: 2, borderColor: '#a855f7', 
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.05)'
  },
  timerText: { color: '#fff', fontSize: 48, fontWeight: '200', fontVariant: ['tabular-nums'] },
  buttonContainer: { flexDirection: 'row', marginTop: 80, gap: 20 },
  button: { 
    paddingVertical: 15, paddingHorizontal: 35, 
    borderRadius: 30, backgroundColor: '#334155' 
  },
  startBtn: { backgroundColor: '#22c55e' },
  stopBtn: { backgroundColor: '#ef4444' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
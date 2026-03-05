import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { getSession } from '@/lib/storage';
import { useFonts, Sora_600SemiBold, Sora_400Regular } from '@expo-google-fonts/sora';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold,
    Sora_400Regular,
  });

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const session = await getSession();
      if (session) {
        router.replace('/(tabs)');
      }
    } catch (error) {
      console.log('No session found');
    }
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Hero Image */}
      <Image
        source={require('@/assets/images/coffee-hero.png')}
        style={styles.heroImage}
        resizeMode="cover"
      />

      {/* Shadow Image overlapping bottom of hero */}
      <Image
        source={require('@/assets/images/coffee-shadow.png')}
        style={styles.shadowImage}
        resizeMode="cover"
      />

      {/* Bottom Container */}
      <View style={styles.bottomContainer}>
        <Text style={styles.title}>
          Fall in Love with Coffee in Blissful Delight!
        </Text>
        <Text style={styles.subtitle}>
          Welcome to our cozy coffee corner, where every cup is a delightful for you.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/auth/register')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  heroImage: {
    width: width,
    height: 500,
  },
  shadowImage: {
    width: width,
    height: 400,
    position: 'absolute',
    top: 400,
  },
  bottomContainer: {
    width: width,
    height: 200,
    backgroundColor: '#050505',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 0,
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 35,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 47,
  },
  subtitle: {
    fontFamily: 'Sora_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    lineHeight: 22,
    paddingTop: 20,
    paddingBottom: 35,
  },
  button: {
    backgroundColor: '#C67942',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
});
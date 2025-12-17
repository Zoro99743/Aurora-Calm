import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import meditationSongs, { categories, getSongsByCategory } from '../data/audioLibrary';
import SessionValidationModal from '../components/SessionValidationModal';

const SessionsScreen = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSong, setSelectedSong] = useState(null);
  const [showDurationModal, setShowDurationModal] = useState(false);
  const [customDuration, setCustomDuration] = useState('');
  const [showValidationModal, setShowValidationModal] = useState(false);

  const filteredSongs = getSongsByCategory(selectedCategory);

  const durationOptions = [
    { value: 5, label: '5 min', icon: '⚡' },
    { value: 10, label: '10 min', icon: '🕐' },
    { value: 15, label: '15 min', icon: '🕑' },
    { value: 'custom', label: 'Custom', icon: '⚙️' },
  ];

  const handleSongPress = (song) => {
    setSelectedSong(song);
    setShowDurationModal(true);
  };

  const handleDurationSelect = (duration) => {
    if (duration === 'custom') {
      // Show custom input (already visible in modal)
      return;
    }

    if (!selectedSong) return;

    // ✅ VALIDATION: Check if duration is at least 1 minute
    if (duration < 1) {
      setShowValidationModal(true);
      return;
    }

    // Navigate to player with selected duration
    navigation.navigate('Player', {
      session: {
        ...selectedSong,
        durationMinutes: duration,
      },
    });

    setShowDurationModal(false);
    setSelectedSong(null);
    setCustomDuration('');
  };

  const handleCustomDurationSubmit = () => {
    const duration = parseInt(customDuration);

    if (!duration || duration > 120) {
      Alert.alert('Invalid Duration', 'Please enter a duration between 1 and 120 minutes');
      return;
    }

    // ✅ VALIDATION: Check if duration is at least 1 minute
    if (duration < 1) {
      setShowValidationModal(true);
      setShowDurationModal(false);
      return;
    }

    if (!selectedSong) return;

    navigation.navigate('Player', {
      session: {
        ...selectedSong,
        durationMinutes: duration,
      },
    });

    setShowDurationModal(false);
    setSelectedSong(null);
    setCustomDuration('');
  };

  const handleLogout = () => {
    logout(() => navigation.reset({ index: 0, routes: [{ name: 'Auth' }] }));
  };

  const renderSong = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleSongPress(item)}
      activeOpacity={0.8}
    >
      <GlassCard style={styles.songCard} animated={false}>
        <View style={styles.songContent}>
          <Text style={styles.thumbnail}>{item.thumbnail}</Text>
          <View style={styles.songInfo}>
            <Text style={[styles.songTitle, { color: theme.text }]}>
              {item.title}
            </Text>
            <Text style={[styles.songDescription, { color: theme.textSecondary }]}>
              {item.description}
            </Text>
            <View style={styles.songMeta}>
              <Text style={[styles.category, { color: theme.accent }]}>
                {item.category}
              </Text>
              {item.isOnline && (
                <Text style={[styles.onlineBadge, { color: theme.secondary }]}>
                  🌐 Online
                </Text>
              )}
            </View>
          </View>
          <Text style={[styles.playIcon, { color: theme.primary }]}>▶</Text>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );

  return (
    <GradientBackground colors={theme.background}>
      <AnimatedThemeWrapper>
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
          <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Text style={[styles.greeting, { color: theme.textSecondary }]}>
                  Hello, {user?.name || 'Meditator'} 👋
                </Text>
                <Text style={[styles.title, { color: theme.text }]}>
                  🎵 Choose Your Session
                </Text>
              </View>
              <View style={styles.headerButtons}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Dashboard')}
                  style={[styles.iconButton, { backgroundColor: theme.glass, borderColor: theme.border }]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.iconButtonText}>📊</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleLogout}
                  style={[styles.iconButton, { backgroundColor: theme.glass, borderColor: theme.border }]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.iconButtonText}>🚪</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Category Filter */}
            <View style={styles.categoriesContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesScroll}
              >
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setSelectedCategory(cat.id)}
                    activeOpacity={0.8}
                    style={[
                      styles.categoryButton,
                      {
                        backgroundColor: selectedCategory === cat.id
                          ? theme.primary
                          : theme.glassDark,
                        borderColor: selectedCategory === cat.id
                          ? theme.primary
                          : theme.border,
                      },
                    ]}
                  >
                    <Text style={styles.categoryIcon}>{cat.icon}</Text>
                    <Text
                      style={[
                        styles.categoryText,
                        {
                          color: selectedCategory === cat.id
                            ? '#fff'
                            : theme.textSecondary,
                        },
                      ]}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Songs List */}
            <FlatList
              data={filteredSongs}
              keyExtractor={(item) => item.id}
              renderItem={renderSong}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={[styles.emptyText, { color: theme.muted }]}>
                    No sessions in this category yet
                  </Text>
                </View>
              }
            />

            {/* Duration Selection Modal */}
            <Modal
              visible={showDurationModal}
              transparent
              animationType="fade"
              onRequestClose={() => {
                setShowDurationModal(false);
                setSelectedSong(null);
                setCustomDuration('');
              }}
            >
              <View style={styles.modalOverlay}>
                <GlassCard style={styles.modalContent} animated={false}>
                  <Text style={[styles.modalTitle, { color: theme.text }]}>
                    ⏱️ Choose Duration
                  </Text>
                  <Text style={[styles.modalSubtitle, { color: theme.textSecondary }]}>
                    {selectedSong?.title}
                  </Text>

                  {/* Duration Options */}
                  <View style={styles.durationGrid}>
                    {durationOptions.map((option) => (
                      <TouchableOpacity
                        key={option.value}
                        onPress={() => handleDurationSelect(option.value)}
                        activeOpacity={0.8}
                        style={[
                          styles.durationButton,
                          {
                            backgroundColor: theme.glassDark,
                            borderColor: theme.border,
                          },
                        ]}
                      >
                        <Text style={styles.durationIcon}>{option.icon}</Text>
                        <Text style={[styles.durationLabel, { color: theme.text }]}>
                          {option.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Custom Duration Input */}
                  <View style={styles.customDurationContainer}>
                    <Text style={[styles.customLabel, { color: theme.textSecondary }]}>
                      Or enter custom duration (1-120 min):
                    </Text>
                    <View style={styles.customInputRow}>
                      <TextInput
                        style={[
                          styles.customInput,
                          {
                            color: theme.text,
                            borderColor: theme.border,
                            backgroundColor: theme.glassDark,
                          },
                        ]}
                        placeholder="e.g., 25"
                        placeholderTextColor={theme.muted}
                        keyboardType="number-pad"
                        value={customDuration}
                        onChangeText={setCustomDuration}
                        maxLength={3}
                      />
                      <TouchableOpacity
                        onPress={handleCustomDurationSubmit}
                        disabled={!customDuration}
                        style={[
                          styles.customSubmitButton,
                          {
                            backgroundColor: customDuration ? theme.primary : theme.muted,
                          },
                        ]}
                      >
                        <Text style={styles.customSubmitText}>Start</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Cancel Button */}
                  <TouchableOpacity
                    onPress={() => {
                      setShowDurationModal(false);
                      setSelectedSong(null);
                      setCustomDuration('');
                    }}
                    style={[styles.cancelButton, { borderColor: theme.border }]}
                  >
                    <Text style={[styles.cancelText, { color: theme.textSecondary }]}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                </GlassCard>
              </View>
            </Modal>

            {/* Session Validation Modal */}
            <SessionValidationModal
              visible={showValidationModal}
              onClose={() => setShowValidationModal(false)}
              theme={theme}
            />
          </View>
        </SafeAreaView>
      </AnimatedThemeWrapper>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    marginTop: 10,
  },
  headerLeft: {
    flex: 1,
    marginRight: 12,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  iconButtonText: {
    fontSize: 20,
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesScroll: {
    paddingRight: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 2,
  },
  categoryIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 20,
  },
  songCard: {
    marginBottom: 16,
  },
  songContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    fontSize: 48,
    marginRight: 16,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  songDescription: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  songMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
  },
  onlineBadge: {
    fontSize: 11,
    fontWeight: '600',
  },
  playIcon: {
    fontSize: 32,
    marginLeft: 12,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  durationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  durationButton: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
  },
  durationIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  durationLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  customDurationContainer: {
    marginBottom: 20,
  },
  customLabel: {
    fontSize: 14,
    marginBottom: 12,
    textAlign: 'center',
  },
  customInputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  customInput: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  customSubmitButton: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  customSubmitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  cancelButton: {
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '700',
  },
});

export default SessionsScreen;

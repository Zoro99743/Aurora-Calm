import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

// Mark which asanas are premium
const ASANAS = [
    { id: '1', title: 'Surya Namaskar', level: 'Beginner', duration: '15 min', image: 'sunny', videoUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4', benefits: ['Improves digestion', 'Tones muscles', 'Promotes weight loss'], steps: ['Stand straight', 'Inhale and lift arms', 'Exhale and bend forward'], isPremium: false },
    { id: '2', title: 'Padmasana', level: 'Beginner', duration: '10 min', image: 'flower', videoUrl: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4', benefits: ['Calms the brain', 'Stimulates the pelvis', 'Stretches the ankles and knees'], steps: ['Sit on the floor', 'Place right foot on left thigh', 'Place left foot on right thigh'], isPremium: false },
    { id: '3', title: 'Vrikshasana', level: 'Intermediate', duration: '5 min', image: 'leaf', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-exercises-in-nature-39904-large.mp4', benefits: ['Improves balance', 'Strengthens thighs', 'Builds focus'], steps: ['Stand tall', 'Place right foot on left inner thigh', 'Bring palms together at chest'], isPremium: false },
    { id: '4', title: 'Bhujangasana', level: 'Intermediate', duration: '8 min', image: 'body', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-practicing-yoga-cobra-pose-outdoors-40247-large.mp4', benefits: ['Strengthens the spine', 'Stretches chest and lungs', 'Stimulates abdominal organs'], steps: ['Lie on stomach', 'Place hands under shoulders', 'Lift chest off floor'], isPremium: false },
    { id: '5', title: 'Shavasana', level: 'All Levels', duration: '10 min', image: 'bed', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-resting-in-yoga-pose-on-the-beach-40248-large.mp4', benefits: ['Calms the brain', 'Helps relieve stress', 'Relaxes the body'], steps: ['Lie flat on back', 'Arms by side', 'Close eyes and relax'], isPremium: false },
    { id: '6', title: 'Trikonasana', level: 'Beginner', duration: '7 min', image: 'triangle', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-stretching-her-arms-at-sunset-40241-large.mp4', benefits: ['Stretches hips', 'Strengthens legs', 'Improves stability'], steps: ['Stand wide legged', 'Reach right hand to right foot', 'Extend left arm up'], isPremium: false },

    // PREMIUM ASANAS
    { id: '7', title: 'Adho Mukha Svanasana', level: 'Intermediate', duration: '5 min', image: 'logo-github', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-stretches-on-the-beach-40243-large.mp4', benefits: ['Energizes the body', 'Stretches shoulders', 'Strengthens arms'], steps: ['Start on hands and knees', 'Lift hips up and back', 'Straighten legs'], isPremium: true, description: 'Advanced downward dog with enhanced breathing techniques' },
    { id: '8', title: 'Virabhadrasana', level: 'Advanced', duration: '12 min', image: 'man', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-in-warrior-pose-by-the-ocean-40251-large.mp4', benefits: ['Strengthens shoulders', 'Tones legs', 'Opens chest'], steps: ['Step feet wide', 'Bend right knee', 'Raise arms overhead'], isPremium: true, description: 'Warrior pose series with guided meditation' },
    { id: '9', title: 'Balasana', level: 'Beginner', duration: '5 min', image: 'happy', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-in-childs-pose-yoga-position-40250-large.mp4', benefits: ['Releases lower back tension', 'Calms the mind', 'Refreshes the body'], steps: ['Kneel on floor', 'Sit back on heels', 'Fold forward resting forehead'], isPremium: true, description: 'Restorative child pose with breathing exercises' },
    { id: '10', title: 'Sirsasana', level: 'Expert', duration: '15 min', image: 'skull', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-athletic-man-doing-a-headstand-in-the-park-42301-large.mp4', benefits: ['Increases blood flow to brain', 'Strengthens core', 'Improves focus'], steps: ['Interlock fingers', 'Place head on floor', 'Lift legs up'], isPremium: true, description: 'Advanced headstand with safety guidance' },
    { id: '11', title: 'Tadasana', level: 'Beginner', duration: '5 min', image: 'accessibility', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-outdoors-40244-large.mp4', benefits: ['Improves posture', 'Strengthens thighs', 'Steady breathing'], steps: ['Stand feet together', 'Arms by side', 'Lengthen spine'], isPremium: false },
    { id: '12', title: 'Uttanasana', level: 'Intermediate', duration: '7 min', image: 'refresh', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-stretching-leg-on-beach-40242-large.mp4', benefits: ['Stretches hamstrings', 'Calms the mind', 'Relieves tension'], steps: ['Stand tall', 'Exhale and fold forward', 'Touch floor or ankles'], isPremium: true, description: 'Deep forward fold with mindfulness practice' },
    { id: '13', title: 'Setu Bandhasana', level: 'Intermediate', duration: '10 min', image: 'boat', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-exercising-on-a-mat-40249-large.mp4', benefits: ['Stretches chest', 'Stimulates thyroid', 'Rejuvenates tired legs'], steps: ['Lie on back', 'Bend knees', 'Lift hips up'], isPremium: true, description: 'Bridge pose with chakra alignment' },
    { id: '14', title: 'Matsyasana', level: 'Beginner', duration: '5 min', image: 'fish', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-meditating-outdoors-40252-large.mp4', benefits: ['Stretches neck', 'Opens chest', 'Relieves respiratory issues'], steps: ['Lie on back', 'Lift chest', 'Drop head back'], isPremium: false },
    { id: '15', title: 'Dhanurasana', level: 'Advanced', duration: '8 min', image: 'bow', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-practicing-yoga-cobra-pose-outdoors-40247-large.mp4', benefits: ['Strengthens back', 'Improves posture', 'Stimulates abdomen'], steps: ['Lie on stomach', 'Grab ankles', 'Lift chest and legs'], isPremium: true, description: 'Bow pose with energy flow techniques' },
    { id: '16', title: 'Bakasana', level: 'Expert', duration: '15 min', image: 'airplane', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-athletic-man-doing-a-headstand-in-the-park-42301-large.mp4', benefits: ['Strengthens arms', 'Tones core', 'Improves balance'], steps: ['Squat down', 'Place hands on floor', 'Lift feet off ground'], isPremium: true, description: 'Crow pose with advanced balancing' },
    { id: '17', title: 'Gomukhasana', level: 'Intermediate', duration: '10 min', image: 'infinite', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-meditating-in-the-forest-42299-large.mp4', benefits: ['Opens hips', 'Stretches shoulders', 'Relieves anxiety'], steps: ['Sit with knees stacked', 'Clasp hands behind back', 'Keep spine straight'], isPremium: true, description: 'Cow face pose with shoulder release' },
    { id: '18', title: 'Natarajasana', level: 'Advanced', duration: '12 min', image: 'star', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-exercises-in-nature-39904-large.mp4', benefits: ['Improves balance', 'Strengthens legs', 'Stretches chest'], steps: ['Stand on one leg', 'Hold other foot back', 'Lean forward reaching out'], isPremium: true, description: 'Dancer pose with grace and flow' },

    // NEW PREMIUM ASANAS
    { id: '19', title: 'Hanumanasana', level: 'Expert', duration: '20 min', image: 'flash', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-stretching-leg-on-beach-40242-large.mp4', benefits: ['Deep hip opening', 'Hamstring flexibility', 'Groin stretch'], steps: ['Start in lunge', 'Slide front foot forward', 'Lower into full split'], isPremium: true, description: 'Full split pose with progressive stretching' },
    { id: '20', title: 'Pincha Mayurasana', level: 'Expert', duration: '18 min', image: 'rocket', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-athletic-man-doing-a-headstand-in-the-park-42301-large.mp4', benefits: ['Shoulder strength', 'Core stability', 'Mental focus'], steps: ['Forearm plank', 'Walk feet closer', 'Kick up to forearm stand'], isPremium: true, description: 'Forearm stand with alignment mastery' },
    { id: '21', title: 'Eka Pada Rajakapotasana', level: 'Advanced', duration: '15 min', image: 'rose', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-exercises-in-nature-39904-large.mp4', benefits: ['Hip flexibility', 'Quad stretch', 'Emotional release'], steps: ['From downward dog', 'Bring knee forward', 'Lower into pigeon'], isPremium: true, description: 'King pigeon pose with heart opening' },
    { id: '22', title: 'Urdhva Dhanurasana', level: 'Advanced', duration: '12 min', image: 'fitness', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-exercising-on-a-mat-40249-large.mp4', benefits: ['Full body stretch', 'Spine flexibility', 'Energy boost'], steps: ['Lie on back', 'Place hands by ears', 'Press up into wheel'], isPremium: true, description: 'Wheel pose with spinal rejuvenation' },
];

const YogaScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { isPremium } = useUser();
    const [filter, setFilter] = useState('all'); // all, free, premium

    const filteredAsanas = ASANAS.filter(asana => {
        if (filter === 'free') return !asana.isPremium;
        if (filter === 'premium') return asana.isPremium;
        return true;
    });

    const handleAsanaPress = (asana) => {
        if (asana.isPremium && !isPremium) {
            navigation.navigate('Payment');
        } else {
            navigation.navigate('AsanaDetail', { asana });
        }
    };

    const renderAsanaCard = ({ item }) => (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: theme.colors.surface }]}
            onPress={() => handleAsanaPress(item)}
            activeOpacity={0.8}
        >
            <View style={[styles.imagePlaceholder, {
                backgroundColor: item.isPremium
                    ? theme.colors.primary + '15'
                    : theme.colors.background
            }]}>
                <Ionicons
                    name={item.image}
                    size={40}
                    color={item.isPremium ? theme.colors.primary : theme.colors.primary}
                />
                {item.isPremium && !isPremium && (
                    <View style={styles.premiumBadge}>
                        <Ionicons name="lock-closed" size={12} color="#FFD700" />
                    </View>
                )}
            </View>
            <View style={styles.cardContent}>
                <View style={styles.titleRow}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]} numberOfLines={1}>
                        {item.title}
                    </Text>
                    {item.isPremium && (
                        <View style={styles.premiumTag}>
                            <Text style={styles.premiumTagText}>PRO</Text>
                        </View>
                    )}
                </View>
                <Text style={[styles.cardLevel, { color: theme.colors.gray }]}>
                    {item.level} • {item.duration}
                </Text>
                {item.isPremium && item.description && (
                    <Text style={[styles.cardDescription, { color: theme.colors.gray }]} numberOfLines={2}>
                        {item.description}
                    </Text>
                )}
            </View>
            <Ionicons
                name={item.isPremium && !isPremium ? "lock-closed" : "chevron-forward"}
                size={24}
                color={item.isPremium && !isPremium ? "#FFD700" : theme.colors.gray}
            />
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper style={styles.container} showBackButton={false}>
            <LinearGradient
                colors={[theme.colors.background, theme.colors.surface]}
                style={styles.gradientBackground}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={[styles.backButton, { backgroundColor: theme.colors.surface }]}
                    >
                        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: theme.colors.text }]}>Yoga Asanas</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Filter Tabs */}
                <View style={styles.filterContainer}>
                    <TouchableOpacity
                        style={[
                            styles.filterTab,
                            filter === 'all' && styles.filterTabActive,
                            { borderColor: theme.colors.primary }
                        ]}
                        onPress={() => setFilter('all')}
                    >
                        <LinearGradient
                            colors={filter === 'all' ? [theme.colors.primary, theme.colors.secondary] : ['transparent', 'transparent']}
                            style={styles.filterGradient}
                        >
                            <Text style={[
                                styles.filterText,
                                { color: filter === 'all' ? '#FFF' : theme.colors.text }
                            ]}>
                                All ({ASANAS.length})
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.filterTab,
                            filter === 'free' && styles.filterTabActive,
                            { borderColor: theme.colors.primary }
                        ]}
                        onPress={() => setFilter('free')}
                    >
                        <LinearGradient
                            colors={filter === 'free' ? [theme.colors.primary, theme.colors.secondary] : ['transparent', 'transparent']}
                            style={styles.filterGradient}
                        >
                            <Text style={[
                                styles.filterText,
                                { color: filter === 'free' ? '#FFF' : theme.colors.text }
                            ]}>
                                Free ({ASANAS.filter(a => !a.isPremium).length})
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.filterTab,
                            filter === 'premium' && styles.filterTabActive,
                            { borderColor: theme.colors.primary }
                        ]}
                        onPress={() => setFilter('premium')}
                    >
                        <LinearGradient
                            colors={filter === 'premium' ? ['#FFD700', '#FFA500'] : ['transparent', 'transparent']}
                            style={styles.filterGradient}
                        >
                            <Ionicons
                                name="star"
                                size={14}
                                color={filter === 'premium' ? '#000' : theme.colors.text}
                                style={{ marginRight: 4 }}
                            />
                            <Text style={[
                                styles.filterText,
                                { color: filter === 'premium' ? '#000' : theme.colors.text }
                            ]}>
                                Premium ({ASANAS.filter(a => a.isPremium).length})
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Asana List */}
                <FlatList
                    data={filteredAsanas}
                    renderItem={renderAsanaCard}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                />
            </LinearGradient>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradientBackground: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.padding,
        paddingTop: 60,
        paddingBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    filterContainer: {
        flexDirection: 'row',
        paddingHorizontal: SIZES.padding,
        marginBottom: 20,
        gap: 10,
    },
    filterTab: {
        flex: 1,
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
    },
    filterTabActive: {
        borderWidth: 0,
    },
    filterGradient: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
    },
    list: {
        paddingHorizontal: SIZES.padding,
        paddingBottom: 20,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SIZES.medium,
        borderRadius: 16,
        marginBottom: SIZES.medium,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    imagePlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.medium,
        position: 'relative',
    },
    premiumBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#000',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFD700',
    },
    cardContent: {
        flex: 1,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    cardTitle: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        flex: 1,
    },
    premiumTag: {
        backgroundColor: '#FFD700',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        marginLeft: 8,
    },
    premiumTagText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#000',
    },
    cardLevel: {
        fontSize: SIZES.small,
        marginBottom: 4,
    },
    cardDescription: {
        fontSize: 11,
        fontStyle: 'italic',
        marginTop: 2,
    },
});

export default YogaScreen;

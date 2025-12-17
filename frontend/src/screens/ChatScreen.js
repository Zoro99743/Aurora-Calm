import React, { useContext, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { ThemeContext } from '../contexts/ThemeContext';
import api from '../services/api';

const ChatScreen = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const outgoing = { role: 'user', content: input };
    setMessages((m) => [...m, outgoing]);
    setInput('');
    setLoading(true);

    try {
      console.log('Sending message to:', api.defaults.baseURL + '/chat');
      const res = await api.post('/chat', { message: outgoing.content });
      console.log('Response received:', res.data);
      setMessages((m) => [...m, { role: 'assistant', content: res.data.reply }]);
    } catch (err) {
      console.error('Chat error:', err);
      let errorMessage = 'Could not reach coach, try again.';

      if (err.response) {
        // Server responded with error
        errorMessage = err.response.data?.message || `Server error: ${err.response.status}`;
      } else if (err.request) {
        // No response received
        errorMessage = 'No response from server. Check if backend is running.';
      } else {
        // Request setup error
        errorMessage = err.message;
      }

      setMessages((m) => [...m, {
        role: 'assistant',
        content: `❌ ${errorMessage}\n\nTip: Make sure the backend server is running on port 7000.`
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground colors={theme.background}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={{ color: theme.muted }}>Back</Text>
      </TouchableOpacity>
      <Text style={[styles.title, { color: theme.text }]}>Meditation Coach</Text>
      <GlassCard style={{ flex: 1 }}>
        <FlatList
          data={messages}
          keyExtractor={(_, idx) => idx.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.bubble,
                {
                  alignSelf: item.role === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: item.role === 'user' ? theme.secondary : theme.glass
                }
              ]}
            >
              <Text style={{ color: item.role === 'user' ? '#0b132b' : theme.text }}>{item.content}</Text>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 12 }}
        />
      </GlassCard>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[styles.inputRow, { borderColor: theme.border }]}>
          <TextInput
            placeholder="Ask for guidance..."
            placeholderTextColor={theme.muted}
            style={[styles.input, { color: theme.text }]}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity
            style={[styles.send, { backgroundColor: theme.secondary }]}
            disabled={loading}
            onPress={send}
          >
            <Text style={{ color: theme.name === 'light' ? '#0f172a' : '#0b132b' }}>
              {loading ? '...' : 'Send'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  bubble: {
    padding: 12,
    borderRadius: 14,
    marginBottom: 8,
    maxWidth: '80%'
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden'
  },
  input: { flex: 1, padding: 12 },
  send: { paddingVertical: 12, paddingHorizontal: 16 }
});

export default ChatScreen;


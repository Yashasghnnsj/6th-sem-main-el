import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, TouchableOpacity, ScrollView, Text, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Markdown from 'react-native-markdown-display';
import apiClient from '../services/apiClient';
import { accent, chatBg, chatBubble } from '../services/theme';

const suggestions = [
  "What's the best crop for red soil?",
  "Current MSP for ragi?",
  "How to treat paddy blast disease?",
  "Best fertilizer for maize?",
];

export default function VaniAIChatScreen({ route }) {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [agents, setAgents] = useState([]);
  const scrollRef = useRef();
  const cropContext = route.params?.cropContext;

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [chat, agents]);

  const sendMessage = async () => {
    if (!message.trim()) return;
    const userMsg = { role: 'user', content: message };
    setChat(prev => [...prev, userMsg]);
    setMessage('');

    setLoading(true);
    setAgents(['Agronomist', 'Plant Pathologist', 'Market Analyst']);

    try {
      const { data } = await apiClient.post('/api/chat', {
        message: userMsg.content,
        history: chat.map(m => ({ role: m.role, content: m.content })),
        context: cropContext || '',
      });
      setAgents([]);
      setChat(prev => [...prev, { role: 'assistant', content: data.reply || data.response }]);
    } catch (err) {
      setAgents([]);
      setChat(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <ScrollView style={styles.messages} ref={scrollRef} keyboardShouldPersistTaps="handled">
          {chat.length === 0 && (
            <View style={styles.welcome}>
              <Ionicons name="leaf" size={48} color={accent} />
              <Text style={styles.welcomeTitle}>Ask Vani AI</Text>
              <Text style={styles.welcomeSub}>Your multi-agent farming assistant</Text>
              {suggestions.map((q, i) => (
                <TouchableOpacity key={i} style={styles.chip} onPress={() => setMessage(q)}>
                  <Text style={styles.chipText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {chat.map((msg, i) => (
            <View key={i} style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
              {msg.role === 'assistant' ? (
                <Markdown style={markdownStyles}>{msg.content}</Markdown>
              ) : (
                <Text style={styles.userText}>{msg.content}</Text>
              )}
            </View>
          ))}

          {loading && (
            <View style={styles.thinkingRow}>
              <ActivityIndicator color={accent} size="small" />
              <Text style={styles.thinkingText}>Agents working</Text>
              {agents.map((a, i) => (
                <View key={i} style={styles.agentTag}>
                  <Text style={styles.agentText}>{a}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            value={message}
            onChangeText={setMessage}
            placeholder="Ask about farming..."
            placeholderTextColor="#888"
            multiline
            maxLength={2000}
          />
          <TouchableOpacity onPress={sendMessage} disabled={loading || !message.trim()} style={styles.sendBtn}>
            <Ionicons name="send" size={24} color={loading || !message.trim() ? '#555' : accent} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: chatBg },
  messages: { flex: 1, padding: 16 },
  welcome: { alignItems: 'center', marginTop: 40, marginBottom: 24 },
  welcomeTitle: { color: accent, fontSize: 26, fontFamily: 'serif', fontWeight: 'bold', marginTop: 8 },
  welcomeSub: { color: '#aaa', fontSize: 14, marginBottom: 20 },
  chip: { backgroundColor: 'rgba(132,204,22,0.1)', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginVertical: 4, width: '100%' },
  chipText: { color: '#ccc' },
  bubble: { padding: 14, borderRadius: 16, marginVertical: 4, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: accent },
  assistantBubble: { alignSelf: 'flex-start', backgroundColor: chatBubble },
  userText: { color: '#000', fontSize: 15 },
  thinkingRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', padding: 8, gap: 6 },
  thinkingText: { color: '#aaa', fontSize: 13 },
  agentTag: { backgroundColor: 'rgba(132,204,22,0.15)', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 3 },
  agentText: { color: accent, fontSize: 11 },
  inputRow: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#1A1A1A', borderTopWidth: 1, borderTopColor: '#333' },
  textInput: { flex: 1, backgroundColor: '#2A2A2A', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10, color: '#fff', maxHeight: 80, fontSize: 15 },
  sendBtn: { padding: 10, marginLeft: 8 },
});

const markdownStyles = {
  body: { color: '#e0e0e0', fontSize: 15 },
  heading1: { color: accent, fontSize: 20 },
  heading2: { color: accent, fontSize: 18 },
  heading3: { color: accent, fontSize: 16 },
  strong: { color: '#fff' },
  bullet_list: { color: '#e0e0e0' },
  ordered_list: { color: '#e0e0e0' },
  code_inline: { backgroundColor: '#333', color: accent },
};

import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, SafeAreaView } from 'react-native';

// Тапсырмаларды импорттау
import ContactsScreen from './task1/src/screens/ContactsScreen';
import RegistrationScreen from './task2/src/screens/RegistrationScreen';

export default function App() {
  // Қай тапсырманы көрсетуді таңдау үшін state қолданамыз
  const [currentTask, setCurrentTask] = useState<1 | 2>(1);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Тапсырмалар арасында ауысу батырмалары (Тексеруге ыңғайлы болу үшін) */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, currentTask === 1 && styles.activeTab]} 
          onPress={() => setCurrentTask(1)}
        >
          <Text style={styles.tabText}>Task 1 (Contacts)</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, currentTask === 2 && styles.activeTab]} 
          onPress={() => setCurrentTask(2)}
        >
          <Text style={styles.tabText}>Task 2 (Form)</Text>
        </TouchableOpacity>
      </View>

      {/* Таңдалған тапсырманы көрсету */}
      <View style={{ flex: 1 }}>
        {currentTask === 1 ? <ContactsScreen /> : <RegistrationScreen />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tabBar: { 
    flexDirection: 'row', 
    height: 50, 
    borderBottomWidth: 1, 
    borderColor: '#ccc',
    backgroundColor: '#fff' 
  },
  tab: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  activeTab: { 
    borderBottomWidth: 3, 
    borderBottomColor: '#0066cc' 
  },
  tabText: { 
    fontWeight: 'bold',
    fontSize: 14
  }
});
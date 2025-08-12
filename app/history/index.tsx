import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import CustomHeader from '../../components/CustomHeader';
import { useHistory } from '../../hooks/useHistory';

export default function HistoryScreen() {
  const { history, clearHistory } = useHistory();
  const router = useRouter();

  const goToCity = (city: string) => {
    router.push(`/details/${city}`);
  };

  return (
    <View style={styles.container}>
      <CustomHeader showBack={true} />
      
      <View style={styles.content}>
        {history.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="time-outline" size={80} color="#CCC" />
            <Text style={styles.emptyTitle}>No search history</Text>
            <Text style={styles.emptyText}>Your recent city searches will appear here</Text>
          </View>
        ) : (
          <>
            <View style={styles.headerRow}>
              <Text style={styles.historyTitle}>Recent searches</Text>
              <TouchableOpacity style={styles.clearButton} onPress={clearHistory}>
                <Ionicons name="trash-outline" size={20} color="#E74C3C" />
                <Text style={styles.clearText}>Clear</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={history}
              keyExtractor={(item) => item}
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item, index }) => (
                <TouchableOpacity style={styles.item} onPress={() => goToCity(item)}>
                  <View style={styles.itemContent}>
                    <View style={styles.itemLeft}>
                      <View style={styles.numberCircle}>
                        <Text style={styles.numberText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.cityName}>{item}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color="#4A90E2" />
                  </View>
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  historyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
    gap: 6,
  },
  clearText: {
    color: '#E74C3C',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#999',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#BBB',
    textAlign: 'center',
    lineHeight: 22,
  },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  numberCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  cityName: {
    fontSize: 18,
    color: '#222',
    fontWeight: '600',
  },
  separator: {
    height: 12,
  },
});

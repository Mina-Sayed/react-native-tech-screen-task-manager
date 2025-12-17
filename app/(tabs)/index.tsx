import { StyleSheet, View, FlatList, Text, SafeAreaView, StatusBar, Platform, LayoutAnimation, UIManager, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

import TaskItem from '@/components/TaskItem';
import TaskInput from '@/components/TaskInput';
import { Task } from '@/types';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (title: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newTask: Task = {
      id: Date.now().toString(),
      title: title,
      completed: false
    };
    setTasks(currentTasks => [newTask, ...currentTasks]);
  };

  const toggleComplete = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTasks(currentTasks =>
      currentTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
    setTasks(currentTasks => currentTasks.filter(task => task.id !== id));
  };

  const selectAll = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const allCompleted = tasks.every(t => t.completed);
    setTasks(currentTasks =>
      currentTasks.map(task => ({ ...task, completed: !allCompleted }))
    );
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Task Manager</Text>
          <Text style={styles.subtitle}>
            {totalCount === 0
              ? "Let's get productive!"
              : `${completedCount} of ${totalCount} completed`}
          </Text>
        </View>
        {totalCount > 0 && (
          <View style={styles.progressBadge}>
            <Text style={styles.progressText}>
              {Math.round((completedCount / totalCount) * 100)}%
            </Text>
          </View>
        )}
      </View>

      <View style={styles.contentContainer}>
        <TaskInput onAddTask={addTask} />

        {/* Select All Button */}
        {totalCount > 0 && (
          <TouchableOpacity onPress={selectAll} style={styles.selectAllButton} activeOpacity={0.7}>
            <Ionicons
              name={allCompleted ? "checkbox" : "checkbox-outline"}
              size={20}
              color={allCompleted ? "#10B981" : "#64748B"}
            />
            <Text style={[styles.selectAllText, allCompleted && styles.selectAllTextActive]}>
              {allCompleted ? "Unselect All" : "Select All"}
            </Text>
          </TouchableOpacity>
        )}

        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onDelete={deleteTask}
              onToggleComplete={toggleComplete}
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconContainer}>
                <Ionicons name="clipboard-outline" size={64} color="#CBD5E1" />
              </View>
              <Text style={styles.emptyTitle}>No tasks yet</Text>
              <Text style={styles.emptyText}>Add your first task above to get started!</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    backgroundColor: '#F8FAFC',
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '500',
  },
  progressBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  progressText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  selectAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },
  selectAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 8,
  },
  selectAllTextActive: {
    color: '#10B981',
  },
  listContainer: {
    paddingBottom: 40,
    flexGrow: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
  }
});

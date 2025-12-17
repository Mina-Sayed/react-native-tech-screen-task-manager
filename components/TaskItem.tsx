import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { Task } from '../types';
import { Ionicons } from '@expo/vector-icons';

interface TaskItemProps {
    task: Task;
    onDelete: (id: string) => void;
    onToggleComplete: (id: string) => void;
}

export default function TaskItem({ task, onDelete, onToggleComplete }: TaskItemProps) {
    return (
        <Pressable
            onPress={() => onToggleComplete(task.id)}
            style={({ pressed }) => [
                styles.container,
                task.completed && styles.completedContainer,
                pressed && styles.pressed
            ]}
        >
            <View style={styles.content}>
                <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]}>
                    {task.completed && (
                        <Ionicons name="checkmark" size={16} color="#fff" />
                    )}
                </View>
                <Text style={[styles.text, task.completed && styles.completedText]} numberOfLines={2}>
                    {task.title}
                </Text>
            </View>
            <TouchableOpacity
                onPress={() => onDelete(task.id)}
                style={styles.deleteButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    completedContainer: {
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
    },
    pressed: {
        transform: [{ scale: 0.98 }],
        opacity: 0.9,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        paddingRight: 12,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#CBD5E1',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    checkboxCompleted: {
        backgroundColor: '#10B981',
        borderColor: '#10B981',
    },
    text: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1E293B',
        flex: 1,
        lineHeight: 22,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#94A3B8',
    },
    deleteButton: {
        width: 40,
        height: 40,
        backgroundColor: '#FEF2F2',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

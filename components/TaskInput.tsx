import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Keyboard, Text } from 'react-native';

interface TaskInputProps {
    onAddTask: (title: string) => void;
}

export default function TaskInput({ onAddTask }: TaskInputProps) {
    const [taskTitle, setTaskTitle] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleAddTask = () => {
        if (taskTitle.trim().length === 0) return;
        onAddTask(taskTitle.trim());
        setTaskTitle('');
        Keyboard.dismiss();
    };

    const isValid = taskTitle.trim().length > 0;

    return (
        <View style={[styles.inputContainer, isFocused && styles.inputContainerFocused]}>
            <TextInput
                placeholder="What needs to be done?"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                value={taskTitle}
                onChangeText={setTaskTitle}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onSubmitEditing={handleAddTask}
                returnKeyType="done"
            />
            <TouchableOpacity
                onPress={handleAddTask}
                style={[styles.button, isValid && styles.buttonActive]}
                disabled={!isValid}
                activeOpacity={0.8}
            >
                <Text style={[styles.buttonText, isValid && styles.buttonTextActive]}>Add</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingLeft: 16,
        paddingRight: 6,
        paddingVertical: 6,
        marginBottom: 20,
        marginTop: 8,
        borderWidth: 2,
        borderColor: '#E2E8F0',
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    inputContainerFocused: {
        borderColor: '#3B82F6',
        shadowColor: '#3B82F6',
        shadowOpacity: 0.1,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#1E293B',
        paddingVertical: 10,
        fontWeight: '500',
    },
    button: {
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderRadius: 12,
        backgroundColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonActive: {
        backgroundColor: '#3B82F6',
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#94A3B8',
    },
    buttonTextActive: {
        color: '#fff',
    },
});

import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function AddTask({ itemsPerPage }) {
    const { t } = useTranslation();

    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [errorDesc, setErrorDesc] = useState<string | null>(null);
    const [tasks, setTasks] = useState<any[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);



    // Load saved tasks on start
    useEffect(() => {
        const loadData = async () => {
            try {
                const jsonValue = await AsyncStorage.getItem('TASKS');
                if (jsonValue != null) {
                    const storedTasks = JSON.parse(jsonValue);
                    setTasks(storedTasks);
                    setCurrentPage(1);
                }
            } catch (e) {
                console.error('Error loading saved tasks:', e);
            }
        };

        loadData();
    }, []);

    // Save tasks when changed
    useEffect(() => {
        const saveData = async () => {
            try {
                await AsyncStorage.setItem('TASKS', JSON.stringify(tasks));
            } catch (e) {
                console.error('Error saving tasks:', e);
            }
        };

        saveData();
    }, [tasks]);

    // Add or update a task
    const handleAddOrSaveTask = () => {
        let valid = true;

        if (title.trim().length === 0) {
            setError(t('signin.errorTitle'));
            valid = false;
        } else setError(null);

        if (desc.trim().length === 0) {
            setErrorDesc(t('signin.errorDesc'));
            valid = false;
        } else setErrorDesc(null);

        if (!valid) return;

        if (editingId) {
            setTasks(prev =>
                prev.map(task =>
                    task.id === editingId
                        ? { ...task, title: title.trim(), description: desc.trim() }
                        : task
                )
            );
            setEditingId(null);
        } else {
            const newTask = {
                id: Date.now().toString(),
                title: title.trim(),
                description: desc.trim(),
                completed: false,
            };
            const newTasks = [...tasks, newTask];
            setTasks(newTasks);

            // Auto-go to last page
            const newTotalPages = Math.ceil(newTasks.length / itemsPerPage);
            setCurrentPage(newTotalPages);
        }

        setTitle('');
        setDesc('');
    };


    return (
        <View style={styles.form}>
            <TextInput
                placeholder={t('signin.addTaskTitle')}
                value={title}
                onChangeText={setTitle}
                style={styles.input}
                accessibilityLabel="task-title"
            />
            {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}

            <TextInput
                placeholder={t('signin.addTaskDesc')}
                value={desc}
                onChangeText={setDesc}
                style={styles.input}
                accessibilityLabel="task-desc"
            />
            {errorDesc ? (
                <Text style={{ color: 'red', marginBottom: 20 }}>{errorDesc}</Text>
            ) : null}

            <View style={styles.view}>
                <Button
                    title={editingId ? t('signin.save') : t('signin.add')}
                    onPress={handleAddOrSaveTask}
                    accessibilityLabel="add-save-button"
                />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20
    },
    form: {
        marginBottom: 12
    },
    input: {
        borderWidth: 1,
        padding: 8,
        marginVertical: 6
    },
    paginationRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    pageInfo: {
        fontSize: 16,
        color: '#333',
    },
    view: {
        marginTop: 20
    }
});

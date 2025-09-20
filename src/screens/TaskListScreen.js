import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { firestore } from '../services/firebase';
import TaskItem from '../components/TaskItem';
import i18n from '../services/i18n';

export default function TaskListScreen({ navigation }) {
  const { user, signOut } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!user) return;
    const ref = firestore.collection('users').doc(user.uid).collection('tasks').orderBy('createdAt', 'desc');
    const unsubscribe = ref.onSnapshot(snapshot => {
      const arr = [];
      snapshot.forEach(doc => arr.push({ id: doc.id, ...doc.data() }));
      setTasks(arr);
    });
    return unsubscribe;
  }, [user]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{i18n.t('tasks')}</Text>
        <Button title={i18n.t('add_task')} onPress={() => navigation.navigate('AddTask')} />
      </View>
      <FlatList data={tasks} keyExtractor={item => item.id} renderItem={({ item }) => <TaskItem item={item} />} />
      <View style={{ height: 12 }} />
      <Button title='Logout' onPress={() => signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 22 }
});

import React, { useState, useContext } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { firestore } from '../services/firebase';
import { AuthContext } from '../context/AuthContext';
import i18n from '../services/i18n';

export default function AddTaskScreen({ navigation, route }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { user } = useContext(AuthContext);

  const handleSave = async () => {
    if (!title) {
      Alert.alert('Erro', 'Title required');
      return;
    }
    try {
      const ref = firestore.collection('users').doc(user.uid).collection('tasks');
      await ref.add({
        title,
        description,
        done: false,
        createdAt: new Date()
      });
      navigation.goBack();
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder={i18n.t('title')} value={title} onChangeText={setTitle} />
      <TextInput style={[styles.input, { height: 100 }]} multiline placeholder={i18n.t('description')} value={description} onChangeText={setDescription} />
      <Button title={i18n.t('save')} onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 }
});

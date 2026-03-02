import React from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { LotteryForm } from '../components/LotteryForm';
import { Toast } from '../components/Toast';

const API_URL = 'http://localhost:3000';

type Props = NativeStackScreenProps<RootStackParamList, 'AddLottery'>;

export const AddLotteryScreen: React.FC<Props> = ({ navigation }) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [toastVisible, setToastVisible] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState('');

  const handleSubmit = (values: {
    name: string;
    prize: string;
    type: string;
  }) => {
    setIsLoading(true);

    void fetch(`${API_URL}/lotteries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: values.name,
        prize: values.prize,
        type: 'simple',
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to add lottery');
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setToastMessage('Lottery added successfully');
        setToastVisible(true);

        setTimeout(() => {
          navigation.navigate('Home');
        }, 1500);

        return data;
      })
      .catch((error) => {
        console.error('Error adding lottery:', error);
        setToastMessage('Failed to create lottery. Please try again.');
        setToastVisible(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <LotteryForm onSubmit={handleSubmit} isLoading={isLoading} />
      </ScrollView>

      <Toast
        visible={toastVisible}
        message={toastMessage}
        onDismiss={() => setToastVisible(false)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
});

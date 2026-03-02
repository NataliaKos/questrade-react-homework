import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';

interface LotteryFormValues {
  name: string;
  prize: string;
  type: string;
}

interface LotteryFormProps {
  onSubmit: (values: LotteryFormValues) => void;
  isLoading: boolean;
}

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .min(4, 'name must be at least 4 characters')
    .required('name is a required field'),
  prize: Yup.string().required('prize is a required field'),
  type: Yup.string()
    .oneOf(['simple'], 'Type must be "simple"')
    .required('Type is required'),
});

export const LotteryForm: React.FC<LotteryFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  return (
    <Formik
      initialValues={{ name: '', prize: '', type: 'simple' }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => (
        <View style={styles.container}>
          <Text style={styles.title}>Add new lottery</Text>

          <View style={styles.fieldContainer}>
            <TextInput
              value={values.name}
              onChangeText={handleChange('name')}
              onBlur={handleBlur('name')}
              editable={!isLoading}
              style={styles.input}
              placeholder="Lottery Name"
              placeholderTextColor="#ccc"
            />
            <View style={styles.underline} />
            {touched.name && errors.name && (
              <Text style={styles.errorText}>{errors.name}</Text>
            )}
          </View>

          <View style={styles.fieldContainer}>
            <TextInput
              value={values.prize}
              onChangeText={handleChange('prize')}
              onBlur={handleBlur('prize')}
              editable={!isLoading}
              style={styles.input}
              placeholder="Lottery Prize"
              placeholderTextColor="#ccc"
            />
            <View style={styles.underline} />
            {touched.prize && errors.prize && (
              <Text style={styles.errorText}>{errors.prize}</Text>
            )}
          </View>

          <TouchableOpacity
            onPress={() => handleSubmit()}
            disabled={isLoading}
            style={[styles.button, isLoading && styles.buttonDisabled]}
          >
            {isLoading ? (
              <ActivityIndicator color="#666" />
            ) : (
              <Text style={styles.buttonText}>ADD</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '400',
    marginBottom: 40,
    marginTop: 20,
    color: '#000',
  },
  fieldContainer: {
    marginBottom: 32,
  },
  input: {
    height: 40,
    paddingHorizontal: 0,
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  underline: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginTop: 4,
  },
  errorText: {
    fontSize: 12,
    color: '#f44336',
    marginTop: 6,
  },
  button: {
    height: 36,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
    minWidth: 64,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { storageService } from '../utils/storage';
import { validateForm, isFormComplete } from '../utils/validation';
import { sendEmailWithData } from '../utils/email';

const SECRET_KEY = 'isbn2026';

const initialForm = {
  isbn: '',
  title: '',
  author: '',
  publisher: '',
  date: '',
};

export default function ISBNScreen() {
  const [form, setForm] = useState(initialForm);
  const [isLocked, setIsLocked] = useState(true);
  const [keyValue, setKeyValue] = useState('');
  const [errors, setErrors] = useState({});
  const [emailTo, setEmailTo] = useState('');

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleUnlock = () => {
    if (keyValue === SECRET_KEY) {
      setIsLocked(false);
      setKeyValue('');
      setErrors({});
    } else {
      Alert.alert('❌ Invalid Key', 'Please enter correct password');
      setKeyValue('');
    }
  };

  const handleLock = () => {
    setIsLocked(true);
    setForm(initialForm);
    setErrors({});
  };

  const handleSave = async () => {
    // Validate form
    const newErrors = validateForm(form);
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('⚠️ Missing Fields', 'Please fill all fields before saving');
      return;
    }

    // Save to storage
    const success = await storageService.saveISBN(form);
    
    if (success) {
      Alert.alert('✅ Success', 'Data saved successfully!');
      setForm(initialForm);
      setErrors({});
    } else {
      Alert.alert('❌ Error', 'Failed to save data');
    }
  };

  const handleSendEmail = async () => {
    // Validate form
    const newErrors = validateForm(form);
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('⚠️ Missing Fields', 'Please fill all fields before sending');
      return;
    }

    if (!emailTo.trim()) {
      Alert.alert('⚠️ Missing Email', 'Please enter email address to send');
      return;
    }

    // Save first
    await storageService.saveISBN(form);

    // Send email
    const success = await sendEmailWithData(
      emailTo,
      'ISBN Data - ' + form.isbn,
      form
    );

    if (success) {
      Alert.alert('✅ Success', 'Data saved and email opened!');
      setForm(initialForm);
      setEmailTo('');
      setErrors({});
    }
  };

  if (isLocked) {
    return (
      <View style={styles.lockContainer}>
        <Text style={styles.lockTitle}>📚 ISBN App</Text>
        <Text style={styles.lockSubtitle}>Enter Password</Text>
        
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter your password"
          secureTextEntry
          value={keyValue}
          onChangeText={setKeyValue}
          placeholderTextColor="#999"
        />
        
        <TouchableOpacity
          style={styles.unlockButton}
          onPress={handleUnlock}
        >
          <Text style={styles.buttonText}>🔓 Unlock</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📚 ISBN Database</Text>
        <TouchableOpacity onPress={handleLock} style={styles.lockBtn}>
          <Text style={styles.lockBtnText}>🔒</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formContainer}>
        {/* ISBN */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>ISBN Number *</Text>
          <TextInput
            style={[styles.input, errors.isbn && styles.inputError]}
            placeholder="e.g., 978-0-123456-78-9"
            value={form.isbn}
            onChangeText={(val) => handleChange('isbn', val)}
            placeholderTextColor="#ccc"
          />
          {errors.isbn && <Text style={styles.errorText}>{errors.isbn}</Text>}
        </View>

        {/* Title */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Book Title *</Text>
          <TextInput
            style={[styles.input, errors.title && styles.inputError]}
            placeholder="Enter book title"
            value={form.title}
            onChangeText={(val) => handleChange('title', val)}
            placeholderTextColor="#ccc"
          />
          {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
        </View>

        {/* Author */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Author Name *</Text>
          <TextInput
            style={[styles.input, errors.author && styles.inputError]}
            placeholder="Enter author name"
            value={form.author}
            onChangeText={(val) => handleChange('author', val)}
            placeholderTextColor="#ccc"
          />
          {errors.author && <Text style={styles.errorText}>{errors.author}</Text>}
        </View>

        {/* Publisher */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Publisher *</Text>
          <TextInput
            style={[styles.input, errors.publisher && styles.inputError]}
            placeholder="Enter publisher name"
            value={form.publisher}
            onChangeText={(val) => handleChange('publisher', val)}
            placeholderTextColor="#ccc"
          />
          {errors.publisher && <Text style={styles.errorText}>{errors.publisher}</Text>}
        </View>

        {/* Date */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Publication Date *</Text>
          <TextInput
            style={[styles.input, errors.date && styles.inputError]}
            placeholder="YYYY-MM-DD"
            value={form.date}
            onChangeText={(val) => handleChange('date', val)}
            placeholderTextColor="#ccc"
          />
          {errors.date && <Text style={styles.errorText}>{errors.date}</Text>}
        </View>

        {/* Submit Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[
              styles.saveButton,
              !isFormComplete(form) && styles.buttonDisabled,
            ]}
            onPress={handleSave}
            disabled={!isFormComplete(form)}
          >
            <Text style={styles.buttonText}>💾 Save</Text>
          </TouchableOpacity>
        </View>

        {/* Email Section */}
        <View style={styles.divider} />
        
        <Text style={styles.sectionTitle}>📧 Send via Email</Text>
        
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="recipient@example.com"
            value={emailTo}
            onChangeText={setEmailTo}
            keyboardType="email-address"
            placeholderTextColor="#ccc"
          />
        </View>

        <TouchableOpacity
          style={[
            styles.emailButton,
            (!isFormComplete(form) || !emailTo.trim()) && styles.buttonDisabled,
          ]}
          onPress={handleSendEmail}
          disabled={!isFormComplete(form) || !emailTo.trim()}
        >
          <Text style={styles.buttonText}>📤 Save & Send Email</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.note}>* All fields are required</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  lockContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 20,
  },
  lockTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  lockSubtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 30,
  },
  passwordInput: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  unlockButton: {
    width: '100%',
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  lockBtn: {
    padding: 10,
  },
  lockBtnText: {
    fontSize: 20,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 15,
  },
  inputError: {
    borderColor: '#FF3B30',
    backgroundColor: '#FFF5F5',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: 5,
    fontWeight: '600',
  },
  buttonGroup: {
    marginTop: 20,
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  emailButton: {
    backgroundColor: '#FF9500',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  note: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Author</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter author"
            value={form.author}
            onChangeText={(value) => handleChange('author', value)}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Publisher</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter publisher"
            value={form.publisher}
            onChangeText={(value) => handleChange('publisher', value)}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Date</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter date"
            value={form.date}
            onChangeText={(value) => handleChange('date', value)}
          />
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Save Data</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  lockContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
  },
  lockTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  passwordInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  unlockButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  errorText: {
    color: '#ff3333',
    marginTop: 10,
    fontSize: 14,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  lockButtonSmall: {
    padding: 8,
  },
  lockButtonText: {
    fontSize: 16,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
});

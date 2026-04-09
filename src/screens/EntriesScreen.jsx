import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Alert,
} from 'react-native';
import { storageService } from '../utils/storage';
import { isFormComplete } from '../utils/validation';

const initialForm = {
  name: '',
  id: '',
  working: '',
  address: '',
  village: '',
  tehsil: '',
  district: '',
  state: '',
  pincode: '',
  dob: '',
  age: '',
  maritalStatus: '',
  gender: '',
  education: '',
  appliedDate: '',
};

export default function EntriesScreen() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const savedRecords = await storageService.getAllEntries();
      setRecords(savedRecords);
    } catch (error) {
      console.error('Error loading records:', error);
    }
  };

  const clearForm = () => {
    setForm(initialForm);
    setErrors({});
  };

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    if (isFormComplete(form)) {
      return true;
    }

    const newErrors = {};
    Object.keys(form).forEach((key) => {
      if (!form[key] || form[key].toString().trim() === '') {
        newErrors[key] = 'Required';
      }
    });
    setErrors(newErrors);
    return false;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      Alert.alert('Missing Fields', 'Please fill all fields before saving');
      return;
    }

    const success = await storageService.saveEntry(form);
    if (success) {
      Alert.alert('Success', 'Record saved successfully!');
      await loadRecords();
      clearForm();
    }
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirm', 'Delete this record?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          await storageService.deleteEntry(id);
          await loadRecords();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.formContainer}>
        <Text style={styles.title}>Data Entry Form</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Name *</Text>
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            placeholder="Enter full name"
            value={form.name}
            onChangeText={(val) => handleChange('name', val)}
            placeholderTextColor="#ccc"
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>ID *</Text>
          <TextInput
            style={[styles.input, errors.id && styles.inputError]}
            placeholder="Enter ID"
            value={form.id}
            onChangeText={(val) => handleChange('id', val)}
            placeholderTextColor="#ccc"
          />
          {errors.id && <Text style={styles.errorText}>{errors.id}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Working Status *</Text>
          <TextInput
            style={[styles.input, errors.working && styles.inputError]}
            placeholder="Yes/No or status"
            value={form.working}
            onChangeText={(val) => handleChange('working', val)}
            placeholderTextColor="#ccc"
          />
          {errors.working && (
            <Text style={styles.errorText}>{errors.working}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Address *</Text>
          <TextInput
            style={[styles.input, errors.address && styles.inputError]}
            placeholder="Enter address"
            value={form.address}
            onChangeText={(val) => handleChange('address', val)}
            placeholderTextColor="#ccc"
          />
          {errors.address && (
            <Text style={styles.errorText}>{errors.address}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Village *</Text>
          <TextInput
            style={[styles.input, errors.village && styles.inputError]}
            placeholder="Enter village"
            value={form.village}
            onChangeText={(val) => handleChange('village', val)}
            placeholderTextColor="#ccc"
          />
          {errors.village && (
            <Text style={styles.errorText}>{errors.village}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Tehsil *</Text>
          <TextInput
            style={[styles.input, errors.tehsil && styles.inputError]}
            placeholder="Enter tehsil"
            value={form.tehsil}
            onChangeText={(val) => handleChange('tehsil', val)}
            placeholderTextColor="#ccc"
          />
          {errors.tehsil && (
            <Text style={styles.errorText}>{errors.tehsil}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>District *</Text>
          <TextInput
            style={[styles.input, errors.district && styles.inputError]}
            placeholder="Enter district"
            value={form.district}
            onChangeText={(val) => handleChange('district', val)}
            placeholderTextColor="#ccc"
          />
          {errors.district && (
            <Text style={styles.errorText}>{errors.district}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>State *</Text>
          <TextInput
            style={[styles.input, errors.state && styles.inputError]}
            placeholder="Enter state"
            value={form.state}
            onChangeText={(val) => handleChange('state', val)}
            placeholderTextColor="#ccc"
          />
          {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Pincode *</Text>
          <TextInput
            style={[styles.input, errors.pincode && styles.inputError]}
            placeholder="Enter pincode"
            value={form.pincode}
            onChangeText={(val) => handleChange('pincode', val)}
            placeholderTextColor="#ccc"
            keyboardType="numeric"
          />
          {errors.pincode && (
            <Text style={styles.errorText}>{errors.pincode}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Date of Birth *</Text>
          <TextInput
            style={[styles.input, errors.dob && styles.inputError]}
            placeholder="DD/MM/YYYY"
            value={form.dob}
            onChangeText={(val) => handleChange('dob', val)}
            placeholderTextColor="#ccc"
          />
          {errors.dob && <Text style={styles.errorText}>{errors.dob}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Age *</Text>
          <TextInput
            style={[styles.input, errors.age && styles.inputError]}
            placeholder="Enter age"
            value={form.age}
            onChangeText={(val) => handleChange('age', val)}
            placeholderTextColor="#ccc"
            keyboardType="numeric"
          />
          {errors.age && <Text style={styles.errorText}>{errors.age}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Marital Status *</Text>
          <TextInput
            style={[styles.input, errors.maritalStatus && styles.inputError]}
            placeholder="Single/Married/Divorced"
            value={form.maritalStatus}
            onChangeText={(val) => handleChange('maritalStatus', val)}
            placeholderTextColor="#ccc"
          />
          {errors.maritalStatus && (
            <Text style={styles.errorText}>{errors.maritalStatus}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Gender *</Text>
          <TextInput
            style={[styles.input, errors.gender && styles.inputError]}
            placeholder="M/F/Other"
            value={form.gender}
            onChangeText={(val) => handleChange('gender', val)}
            placeholderTextColor="#ccc"
          />
          {errors.gender && (
            <Text style={styles.errorText}>{errors.gender}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Education *</Text>
          <TextInput
            style={[styles.input, errors.education && styles.inputError]}
            placeholder="e.g., 12th, Bachelor, Master"
            value={form.education}
            onChangeText={(val) => handleChange('education', val)}
            placeholderTextColor="#ccc"
          />
          {errors.education && (
            <Text style={styles.errorText}>{errors.education}</Text>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Applied Date *</Text>
          <TextInput
            style={[styles.input, errors.appliedDate && styles.inputError]}
            placeholder="DD/MM/YYYY"
            value={form.appliedDate}
            onChangeText={(val) => handleChange('appliedDate', val)}
            placeholderTextColor="#ccc"
          />
          {errors.appliedDate && (
            <Text style={styles.errorText}>{errors.appliedDate}</Text>
          )}
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.saveBtn, !isFormComplete(form) && styles.buttonDisabled]}
            onPress={handleSave}
            disabled={!isFormComplete(form)}
          >
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.note}>* All fields are required</Text>
        </View>
      </ScrollView>

      {records.length > 0 && (
        <View style={styles.recordsList}>
          <Text style={styles.recordsTitle}>All Records ({records.length})</Text>
          <FlatList
            data={records}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.recordItem}
                onPress={() => setForm(item)}
              >
                <View style={styles.recordContent}>
                  <Text style={styles.recordName}>{item.name}</Text>
                  <Text style={styles.recordId}>ID: {item.id}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => handleDelete(item.id)}
                  style={styles.deleteBtn}
                >
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  fieldGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 11,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 14,
  },
  inputError: {
    borderColor: '#FF3B30',
    backgroundColor: '#FFF5F5',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },
  buttonGroup: {
    marginTop: 15,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: '#34C759',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  footer: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  note: {
    fontSize: 11,
    color: '#999',
    fontStyle: 'italic',
  },
  recordsList: {
    maxHeight: 180,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },
  recordsTitle: {
    fontSize: 13,
    fontWeight: '700',
    padding: 10,
    backgroundColor: '#f0f0f0',
    color: '#333',
  },
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  recordContent: {
    flex: 1,
  },
  recordName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  recordId: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  deleteBtn: {
    padding: 5,
  },
  deleteBtnText: {
    fontSize: 12,
    color: '#FF3B30',
    fontWeight: '600',
  },
});

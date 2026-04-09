import * as MailComposer from 'expo-mail-composer';
import { Alert } from 'react-native';

export const sendEmailWithData = async (email, subject, data, fileName = 'form-data.txt') => {
  try {
    // Check if email is available
    const isAvailable = await MailComposer.isAvailableAsync();
    
    if (!isAvailable) {
      Alert.alert('Error', 'Email is not configured on this device');
      return false;
    }

    // Format the data
    const formattedData = Object.entries(data)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    // Send email
    await MailComposer.composeAsync({
      recipients: [email],
      subject: subject,
      body: `Please find the form data below:\n\n${formattedData}`,
      isHtml: false,
    });

    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    Alert.alert('Error', 'Failed to send email');
    return false;
  }
};

// Send to multiple emails
export const sendEmailToMultiple = async (emails, subject, data) => {
  try {
    const isAvailable = await MailComposer.isAvailableAsync();
    
    if (!isAvailable) {
      Alert.alert('Error', 'Email is not configured on this device');
      return false;
    }

    const formattedData = Object.entries(data)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    await MailComposer.composeAsync({
      recipients: emails,
      subject: subject,
      body: `Please find the form data below:\n\n${formattedData}`,
      isHtml: false,
    });

    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    Alert.alert('Error', 'Failed to send email');
    return false;
  }
};

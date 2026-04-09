// Form validation utility
export const validateForm = (form) => {
  const errors = {};
  
  // Check for empty fields
  Object.keys(form).forEach(key => {
    if (!form[key] || form[key].toString().trim() === '') {
      errors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
    }
  });

  return errors;
};

// Check if form is complete (no empty fields)
export const isFormComplete = (form) => {
  return Object.values(form).every(value => value && value.toString().trim() !== '');
};

// Format form data for display
export const formatFormData = (form) => {
  return Object.entries(form)
    .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`)
    .join('\n');
};

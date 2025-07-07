
export const validateContactForm = (formData) => {
  const errors = {};

  // First Name
  if (!formData.first_name.trim()) {
    errors.first_name = "First name is required.";
  } else if (!/^[a-zA-Z\s'-]+$/.test(formData.first_name.trim())) {
    errors.first_name = "First name can only contain letters and spaces.";
  }

  // Last Name
  if (!formData.last_name.trim()) {
    errors.last_name = "Last name is required.";
  } else if (!/^[a-zA-Z\s'-]+$/.test(formData.last_name.trim())) {
    errors.last_name = "Last name can only contain letters and spaces.";
  }

  // Email
  if (!formData.email.trim()) {
    errors.email = "Email is required.";
  } else if (
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email.trim())
  ) {
    errors.email = "Please enter a valid email address.";
  }

  // Phone (Indian number format)
  const phone = formData.phone.trim();
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

    // Message
   const message = formData.message?.trim() || "";
  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 5) {
    errors.message = "Message must be at least 5 characters.";
  } else if (message.length > 1000) {
    errors.message = "Message can't exceed 1000 characters.";
  }

  return errors;
};


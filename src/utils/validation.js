export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email address is required.';
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.trim())) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validatePhone(phone) {
  if (!phone || !phone.trim()) return 'Phone number is required.';
  const digits = phone.replace(/[^0-9]/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid phone number (10 to 15 digits).';
  }
  return '';
}

export function validateAdmissionForm(values) {
  const errors = {};

  if (!values.studentName || values.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student name.';
  }

  if (!values.parentName || values.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian name.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhone(values.phone);
  if (phoneError) errors.phone = phoneError;

  if (!values.programme || !values.programme.trim()) {
    errors.programme = 'Please select a programme of interest.';
  }

  if (!values.message || values.message.trim().length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }

  return errors;
}

export function validateContactForm(values) {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhone(values.phone);
  if (phoneError) errors.phone = phoneError;

  if (!values.subject || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message || values.message.trim().length < 10) {
    errors.message = 'Please write your message (at least 10 characters).';
  }

  return errors;
}

const ENQUIRIES_STORAGE_KEY = 'alkahf_enquiries_v1';

export function getSavedEnquiries() {
  try {
    const raw = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEnquiryRecord(record) {
  try {
    const existing = getSavedEnquiries();
    const updated = [
      {
        id: `ENQ-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }),
        status: 'Recorded Locally',
        ...record
      },
      ...existing
    ];
    localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

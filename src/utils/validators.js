export function validateEnquiryForm(values) {
  const errors = {};

  if (!values.name || !values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.country || !values.country.trim()) {
    errors.country = 'Please enter your destination country.';
  }

  if (!values.product || !values.product.trim()) {
    errors.product = 'Please select a product or service.';
  }

  if (values.email && values.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  return errors;
}

export function validateFarmTourForm(values) {
  const errors = {};

  if (!values.name || !values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!values.phoneOrEmail || !values.phoneOrEmail.trim()) {
    errors.phoneOrEmail = 'Please provide a phone number or email address.';
  }
  if (!values.preferredDate || !values.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred visit date.';
  }

  return errors;
}

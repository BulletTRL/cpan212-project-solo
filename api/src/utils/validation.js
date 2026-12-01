export function messagesByField(validationError) {
  const messages = {};
  for (const [field, error] of Object.entries(validationError.errors)) {
    messages[field === 'plan' ? 'planId' : field] = error.message;
  }
  return messages;
}

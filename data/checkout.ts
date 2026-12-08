export const product = { name: 'Sauce Labs Backpack', price: '$29.99' };

export const customer = { firstName: 'Test', lastName: 'Learner', postalCode: '12345' };

export const requiredFieldCases = [
  {
    title: 'first name',
    data: { firstName: '', lastName: customer.lastName, postalCode: customer.postalCode },
    error: 'Error: First Name is required',
  },
  {
    title: 'last name',
    data: { firstName: customer.firstName, lastName: '', postalCode: customer.postalCode },
    error: 'Error: Last Name is required',
  },
  {
    title: 'postal code',
    data: { firstName: customer.firstName, lastName: customer.lastName, postalCode: '' },
    error: 'Error: Postal Code is required',
  },
];

export const messages = {
  itemTotal: `Item total: ${product.price}`,
  orderComplete: 'Thank you for your order!',
};

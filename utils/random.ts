import { faker } from '@faker-js/faker';

export type RandomCheckoutData = {
	firstName: string;
	lastName: string;
	postalCode: string;
};

export const generateRandomCheckoutData = (): RandomCheckoutData => ({
	firstName: faker.person.firstName(),
	lastName: faker.person.lastName(),
	postalCode: faker.location.zipCode('#####'),
});

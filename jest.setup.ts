// jest.setup.ts
import '@testing-library/jest-dom';
// import 'whatwg-fetch'
import { server } from '@/common/mock/server';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

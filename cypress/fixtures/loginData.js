export const validLogin = [
    {
        username: 'Admin',
        password: 'admin123',
        expectedUrl: '/dashboard/index',
    },
];

export const invalidLogin = [
    {
        username: 'wrongUser',
        password: 'admin123',
        error: 'Invalid credentials',
    },
    {
        username: 'Admin',
        password: 'wrongPassword',
        error: 'Invalid credentials',
    },
    {
        username: 'wrongUser',
        password: 'wrongPassword',
        error: 'Invalid credentials',
    },
];

export const missingLogin = [
    {
        username: '',
        password: '',
        usernameError: 'Required',
        passwordError: 'Required',
    },
    {
        username: '',
        password: 'admin123',
        usernameError: 'Required',
        passwordError: '',
    },
    {
        username: 'Admin',
        password: '',
        usernameError: '',
        passwordError: 'Required',
    },
];
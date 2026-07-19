import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'RBAC System API',
      version: '1.0.0',
      description: 'Cookie-authenticated user management API.',
    },
    servers: [{ url: '/api/v1' }],
    components: {
      securitySchemes: { cookieAuth: { type: 'apiKey', in: 'cookie', name: 'accessToken' } },
      schemas: {
        Role: {
          type: 'object',
          required: ['id', 'name', 'permissions'],
          properties: {
            id: { type: 'string', example: '65c0a1d2e3f4567890123456' },
            name: { type: 'string', example: 'admin' },
            permissions: { type: 'array', items: { type: 'string' }, example: ['users:read'] },
          },
        },
        User: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            roles: { type: 'array', items: { $ref: '#/components/schemas/Role' } },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: { code: { type: 'string' }, message: { type: 'string' }, details: {} },
            },
          },
        },
      },
    },
    paths: {
      '/auth/login': {
        post: {
          tags: ['Authentication'],
          summary: 'Sign in and set the access cookie',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['email', 'password'],
                  properties: {
                    email: { type: 'string', format: 'email', example: 'admin@example.com' },
                    password: { type: 'string', format: 'password', example: 'AdminPassword123!' },
                  },
                },
              },
            },
          },
          responses: {
            '200': { description: 'Authenticated' },
            '401': {
              description: 'Invalid credentials',
              content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
            },
            '422': { description: 'Invalid request' },
          },
        },
      },
      '/auth/logout': {
        post: {
          tags: ['Authentication'],
          summary: 'Clear the access cookie',
          responses: { '204': { description: 'Signed out' } },
        },
      },
      '/users': {
        get: {
          tags: ['Users'],
          security: [{ cookieAuth: [] }],
          summary: 'List users',
          responses: {
            '200': { description: 'Users' },
            '403': { description: 'Insufficient permission' },
          },
        },
        post: {
          tags: ['Users'],
          security: [{ cookieAuth: [] }],
          summary: 'Create user',
          responses: {
            '201': { description: 'User created' },
            '409': { description: 'Email already exists' },
          },
        },
      },
      '/users/{id}': {
        delete: {
          tags: ['Users'],
          security: [{ cookieAuth: [] }],
          summary: 'Delete a user',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            '204': { description: 'Deleted' },
            '404': { description: 'User not found' },
          },
        },
      },
      '/roles/assign': {
        post: {
          tags: ['Roles'],
          security: [{ cookieAuth: [] }],
          summary: 'Replace a user’s roles',
          responses: { '200': { description: 'Roles assigned' } },
        },
      },
      '/me': {
        get: {
          tags: ['Profile'],
          security: [{ cookieAuth: [] }],
          summary: 'Get current user profile',
          responses: { '200': { description: 'Profile' } },
        },
      },
      '/me/permissions': {
        get: {
          tags: ['Profile'],
          security: [{ cookieAuth: [] }],
          summary: 'Get effective permissions',
          responses: { '200': { description: 'Permissions' } },
        },
      },
    },
  },
  apis: [],
});

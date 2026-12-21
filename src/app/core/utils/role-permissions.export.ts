export type Permission =
    'users:crud'
    | 'year:crud'
    | 'promotion:crud'
    | 'session:crud'
    | 'payment-plans:crud'
    | 'installment-plans:crud';

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
    ADMIN: ['users:crud',
        'year:crud', 'promotion:crud', 'session:crud', 'payment-plans:crud', 'installment-plans:crud'
    ],
    STAFF: [],
};

export type RouteAccess = {
    permissions?: Permission[];
    match?: 'all' | 'any';
};

'use client';

import ErrorView from '@/views/Error';

export default function ServerError() {
    return <ErrorView error={{ status: 500, message: 'Server Error' }} />;
}

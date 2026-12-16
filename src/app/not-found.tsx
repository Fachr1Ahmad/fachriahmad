import ErrorView from '@/views/Error';

export default function NotFound() {
    return <ErrorView error={{ status: 404, message: 'Not Found' }} />;
}

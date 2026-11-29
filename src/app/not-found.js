import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Container className="grid min-h-screen place-content-center gap-6 py-24 text-center">
      <h1 className="font-sans text-5xl font-bold">Page not found</h1>
      <p className="text-muted">The page you are looking for does not exist or has moved.</p>
      <div><Button href="/" variant="dark">Back to home</Button></div>
    </Container>
  );
}

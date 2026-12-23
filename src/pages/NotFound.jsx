import { person } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';

export default function NotFound() {
    usePageMeta({ title: `Page not found | ${person.name}`, description: 'This page could not be found.', noindex: true });
    return (
        <PageHeader eyebrow="404" title="This page could not be *found.*" intro="The address may be mistyped, or the page has moved.">
            <div className="mt-10">
                <Button to="/">Back to home</Button>
            </div>
        </PageHeader>
    );
}

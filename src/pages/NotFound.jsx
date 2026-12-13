import { Button } from "@/design-system";

export const NotFound = () => (
    <main className="lost">
        <h1 className="ds-t-page">This page isn't here.</h1>
        <p className="ds-t-lead pf-muted">It may still be in progress, or the address may be wrong.</p>
        <div className="ds-actions">
            <Button size="lg" href="/">Back to home</Button>
            <Button size="lg" variant="secondary" onClick={() => window.history.back()}>Go back</Button>
        </div>
    </main>
);

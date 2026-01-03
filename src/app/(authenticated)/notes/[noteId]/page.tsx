export default async function NotePage({ params }: { params: Promise<{ noteId: string }> }) {

    const { noteId } = (await params);

    return (
        <div>Showing note {noteId}</div>
    );
}
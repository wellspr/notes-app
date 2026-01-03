export default async function NoteDeletePage({ params }: { params: Promise<{ noteId: string }> }) {

    const { noteId } = (await params);

    return (
        <div>Deleting note {noteId}</div>
    );
}
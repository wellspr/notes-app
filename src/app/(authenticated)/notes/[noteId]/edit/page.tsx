export default async function NoteEditPage({ params }: { params: Promise<{ noteId: string }> }) {

    const { noteId } = (await params);

    return (
        <div>Editing note {noteId}</div>
    );
}
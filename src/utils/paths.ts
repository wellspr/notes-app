export const paths = {
    home: "/",
    notes: "/notes",
    writeNote: "/notes/write",
    noteDetail: (noteId: string) => `/notes/${noteId}`,
    editNote: (noteId: string) => `/notes/${noteId}/edit`,
    deleteNote: (noteId: string) => `/notes/${noteId}/delete`,
    login: "/login",
    dashboard: "/dashboard",
}
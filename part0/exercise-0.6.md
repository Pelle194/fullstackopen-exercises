```mermaid
sequenceDiagram
    actor user
    participant browser
    participant server

    user->>browser: Writes a new note and clicks Save

    Note over browser: JavaScript prevents the default form submission
    Note over browser: JavaScript creates the note with its content and date
    Note over browser: The note is added to the list and the page is updated

    browser->>server: POST /exampleapp/new_note_spa (JSON data)

    Note over server: The server stores the new note

    server-->>browser: 201 Created - note created

    Note over browser: The page is not reloaded
```
